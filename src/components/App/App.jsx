import React from 'react';
import './App.css';

import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';
import Playlist from '../Playlist/Playlist';
import Soundboard from '../Soundboard/Soundboard';

const searchResults = [
    {
        id: '0',
        name: 'bark',
        username: 'doggo',
        category: 'animal sounds',
        duration: '5',
    },
    {
        id: '1',
        name: 'meow',
        username: 'kitty',
        category: 'animal sounds',
        duration: '6',
    },
    {
        id: '2',
        name: 'car starting',
        username: 'ford',
        category: 'vechicles',
        duration: '10',
    },
];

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
                    <SearchResults searchResults={searchResults} />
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
