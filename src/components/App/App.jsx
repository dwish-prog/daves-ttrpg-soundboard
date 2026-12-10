import React, { useState, useCallback } from 'react';
import './App.css';

import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';
import Collection from '../Collection/Collection';
import Freesound from '../../util/Freesound';

function App() {
    const [searchResults, setSearchResults] = useState([]);
    const [collectionName, setCollectionName] = useState('New Collection');
    const [collectionTracks, setCollectionTracks] = useState([]);

    const search = useCallback((term) => {
        Freesound.search(term).then(setSearchResults);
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
        const trackUrls = collectionName.Tracks.map((track) => track.url);
        Freesound.saveCollection(collectionName, trackUrls).then(() => {
            setCollectionName('New Collection');
            setCollectionTracks([]);
        });
    }, [collectionName, collectionTracks]);

    return (
        <>
            <header>
                <h1>Dave's D&D Soundboard</h1>
                <p>
                    Browse, play and save sounds from{' '}
                    <a href="https://freesound.org/" target="blank">
                        freesound.org
                    </a>
                    .
                </p>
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
                </div>
            </main>
        </>
    );
}

export default App;
