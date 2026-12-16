const clientId = 'euh23GOc4NnYbUbQwfMl';
const redirectUri = `${window.location.origin}${import.meta.env.BASE_URL}`;
const AUTH_STORAGE_KEY = 'freesound_oauth_pkce';
let accessToken;

function randomBytes(length) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    return bytes;
}

function bytesToBase64Url(bytes) {
    let binary = '';
    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }
    return btoa(binary)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}

async function createPkceParams() {
    const state = bytesToBase64Url(randomBytes(32));
    const codeVerifier = bytesToBase64Url(randomBytes(32));
    const digest = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(codeVerifier),
    );
    const codeChallenge = bytesToBase64Url(new Uint8Array(digest));

    return { state, codeVerifier, codeChallenge };
}

const Freesound = {
    async login() {
        const { state, codeVerifier, codeChallenge } = await createPkceParams();

        sessionStorage.setItem(
            AUTH_STORAGE_KEY,
            JSON.stringify({ state, codeVerifier }),
        );

        const params = new URLSearchParams({
            client_id: clientId,
            response_type: 'code',
            redirect_uri: redirectUri,
            code_challenge: codeChallenge,
            code_challenge_method: 'S256',
            state,
        });

        window.location.assign(
            `https://freesound.org/apiv2/oauth2/authorize/?${params.toString()}`,
        );
    },

    logout() {
        accessToken = undefined;
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
    },

    async handleCallback() {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');
        const state = params.get('state');
        const error = params.get('error');

        if (!code && !state && !error) {
            return null;
        }

        const rawAuth = sessionStorage.getItem(AUTH_STORAGE_KEY);
        sessionStorage.removeItem(AUTH_STORAGE_KEY);

        if (!rawAuth) {
            throw new Error('Missing saved OAuth session state.');
        }

        const { state: expectedState, codeVerifier } = JSON.parse(rawAuth);

        if (!state || state !== expectedState) {
            throw new Error('OAuth state mismatch; aborting authentication.');
        }

        if (error) {
            throw new Error(`Freesound authorization failed: ${error}`);
        }

        if (!code) {
            throw new Error('Missing authorization code in callback URL.');
        }

        return { code, codeVerifier };
    },

    async exchangeCode({ code, codeVerifier }) {
        const body = new URLSearchParams({
            client_id: clientId,
            grant_type: 'authorization_code',
            code,
            redirect_uri: redirectUri,
            code_verifier: codeVerifier,
        });

        const response = await fetch(
            'https://freesound.org/apiv2/oauth2/access_token/',
            {
                method: 'POST',
                body,
            },
        );

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(
                `Token exchange failed (${response.status}): ${errorText}`,
            );
        }

        const data = await response.json();
        accessToken = data.access_token;
        return data;
    },

    async search(term) {
        if (!term || !term.trim()) {
            return [];
        }

        if (!accessToken) {
            throw new Error(
                'Not authenticated with Freesound. Log in before searching.',
            );
        }

        const params = new URLSearchParams({
            query: term.trim(),
            fields: 'id,name,url,duration,username,category,license,previews',
        });

        const response = await fetch(
            `https://freesound.org/apiv2/search/text/?${params.toString()}`,
            { headers: { Authorization: `Bearer ${accessToken}` } },
        );

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(
                `Freesound search failed (${response.status}): ${errorText}`,
            );
        }

        const data = await response.json();

        if (!Array.isArray(data.results)) {
            return [];
        }

        return data.results.map((sound) => ({
            id: sound.id,
            name: sound.name,
            author: sound.username,
            duration: sound.duration,
            category: sound.category,
            license: sound.license,
            url: sound.url,
            previewUrl:
                sound.previews?.['preview-hq-mp3'] ??
                sound.previews?.['preview-lq-mp3'] ??
                null,
        }));
    },
};

export default Freesound;
