import React from 'react';
import './Soundboard.css';
import TrackList from '../TrackList/TrackList';

function Soundboard() {
    return (
        <div className="Soundboard">
            <input defaultValue={'New Soundboard'} />
            {/* <TrackList /> */}
            <button>Save [WIP]</button>
        </div>
    );
}

export default Soundboard;
