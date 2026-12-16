import React, { useState, useCallback, useEffect, useRef } from 'react';
import './App.css';

import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';
import Collection from '../Collection/Collection';
import Freesound from '../../util/Freesound';

const COLLECTIONS_STORAGE_KEY = 'ttrpg_soundboard_collections';

function loadInitialCollections() {
    try {
        const raw = localStorage.getItem(COLLECTIONS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function App() {
    const [searchResults, setSearchResults] = useState([]);
    const [collectionName, setCollectionName] = useState('New Collection');
    const [collectionTracks, setCollectionTracks] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const didHandleCallback = useRef(false);
    const [savedCollections, setSavedCollections] = useState(
        loadInitialCollections,
    );
    const [statusMessage, setStatusMessage] = useState('');

    useEffect(() => {
        try {
            localStorage.setItem(
                COLLECTIONS_STORAGE_KEY,
                JSON.stringify(savedCollections),
            );
        } catch {
            setErrorMessage('Could not save collections to browser storage.');
        }
    }, [savedCollections]);

    useEffect(() => {
        if (didHandleCallback.current) return;
        didHandleCallback.current = true;

        Freesound.handleCallback()
            .then((callbackData) => {
                if (!callbackData) return null;

                window.history.replaceState(
                    {},
                    document.title,
                    window.location.pathname,
                );
                return Freesound.exchangeCode(callbackData);
            })
            .then((tokenData) => {
                if (tokenData) {
                    setIsAuthenticated(true);
                    setErrorMessage('');
                }
            })
            .catch((err) => {
                setErrorMessage(err.message);
            });
    }, []);

    const search = useCallback((term) => {
        setErrorMessage('');
        Freesound.search(term)
            .then(setSearchResults)
            .catch((err) => setErrorMessage(err.message));
    }, []);

    const addTrack = useCallback(
        (track) => {
            if (
                collectionTracks.some(
                    (savedTrack) => savedTrack.id === track.id,
                )
            )
                return;

            setCollectionTracks((prevTracks) => [...prevTracks, track]);
        },
        [collectionTracks],
    );

    const removeTrack = useCallback((track) => {
        setCollectionTracks((prevTracks) =>
            prevTracks.filter((currentTrack) => currentTrack.id !== track.id),
        );
    }, []);

    const updateCollectionName = useCallback((name) => {
        setCollectionName(name);
    }, []);

    const saveCollection = useCallback(() => {
        if (!collectionTracks.length) {
            setStatusMessage(
                'Add at least one sound before saving a collection.',
            );
            return;
        }

        const trimmedName = collectionName.trim() || 'Untitled Collection';
        const entry = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name: trimmedName,
            tracks: collectionTracks,
            savedAt: new Date().toISOString(),
        };

        setSavedCollections((prev) => [entry, ...prev]);
        setCollectionName('New Collection');
        setCollectionTracks([]);
        setErrorMessage('');
        setStatusMessage(
            `Saved "${trimmedName}" (${entry.tracks.length} sounds).`,
        );
    }, [collectionName, collectionTracks]);

    const loadCollection = useCallback((collection) => {
        setCollectionName(collection.name);
        setCollectionTracks(collection.tracks);
        setStatusMessage(`Loaded "${collection.name}".`);
    }, []);

    const deleteSavedCollection = useCallback((id) => {
        setSavedCollections((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const logout = useCallback(() => {
        Freesound.logout();
        setIsAuthenticated(false);
        setSearchResults([]);
        setErrorMessage('');
    }, []);

    return (
        <>
            <header>
                <h1>Dave's TTRPG Soundboard</h1>
                <p>
                    Browse, play and save sounds from{' '}
                    <a
                        href="https://freesound.org/"
                        target="_blank"
                        rel="noopener noreferrer">
                        freesound.org
                    </a>{' '}
                </p>
                <p>(Requires connected Freesound Account) .</p>
                {!isAuthenticated ? (
                    <button type="button" onClick={() => Freesound.login()}>
                        Log in with Freesound
                    </button>
                ) : (
                    <button type="button" onClick={logout}>
                        Log out (clears search results)
                    </button>
                )}
                {errorMessage && <p role="alert">{errorMessage}</p>}
            </header>
            <main className="App">
                <div className="Search">
                    <SearchBar onSearch={search} />
                    <SearchResults
                        searchResults={searchResults}
                        onAdd={addTrack}
                    />
                </div>
                <div className="Results">
                    <Collection
                        collectionName={collectionName}
                        collectionTracks={collectionTracks}
                        onNameChange={updateCollectionName}
                        onRemove={removeTrack}
                        onSave={saveCollection}
                    />
                    {statusMessage && <p role="status">{statusMessage}</p>}

                    <section className="SavedCollections">
                        <h2>Saved Collections</h2>
                        {savedCollections.length === 0 ? (
                            <p className="SavedCollections-empty">
                                No saved collections yet.
                            </p>
                        ) : (
                            <ul className="SavedCollections-list">
                                {savedCollections.map((item) => (
                                    <li
                                        key={item.id}
                                        className="SavedCollection-item">
                                        <div className="SavedCollection-info">
                                            <span className="SavedCollection-name">
                                                {item.name}
                                            </span>
                                            <span className="SavedCollection-count">
                                                {item.tracks.length}{' '}
                                                {item.tracks.length === 1
                                                    ? 'sound'
                                                    : 'sounds'}
                                            </span>
                                        </div>
                                        <div className="SavedCollection-actions">
                                            <button
                                                type="button"
                                                className="SavedCollection-load"
                                                onClick={() =>
                                                    loadCollection(item)
                                                }>
                                                Load
                                            </button>
                                            <button
                                                type="button"
                                                className="SavedCollection-delete"
                                                onClick={() =>
                                                    deleteSavedCollection(
                                                        item.id,
                                                    )
                                                }>
                                                Delete
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </main>
        </>
    );
}

export default App;
