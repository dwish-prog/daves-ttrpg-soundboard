import React from 'react';
import './Track.css';

function Track() {
    return (
        <div className="Track">
            <div className="Track-information">
                <h3>Test Track</h3>
                <p>An artist | An album</p>
            </div>
            <audio></audio>
        </div>
    );
}

export default Track;
