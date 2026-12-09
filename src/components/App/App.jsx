import React from 'react';
import './App.css';

import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';
import Playlist from '../Playlist/Playlist';
import Soundboard from '../Soundboard/Soundboard';

function App() {
    return (
        <>
            <header>
                <h1>Dave's D&D Soundboard</h1>
                <p>
                    Browse and play sounds from{' '}
                    <a href="https://freesound.org/" target="blank">
                        freesound.org
                    </a>
                    .
                </p>
            </header>
            <main className="App">
                <div className="Search">
                    <SearchBar />
                    <SearchResults />
                </div>
                <div className="Results">
                    <Playlist />
                    <Soundboard />
                </div>
            </main>
        </>
    );
}

export default App;
