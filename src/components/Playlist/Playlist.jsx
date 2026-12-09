import React from 'react';
import './Playlist.css';
import TrackList from '../TrackList/TrackList';

function Playlist() {
    return (
        <div className="Playlist">
            <input defaultValue={'New Playlist'} />
            {/* <TrackList /> */}
            <button>Save [WIP]</button>
        </div>
    );
}

export default Playlist;
