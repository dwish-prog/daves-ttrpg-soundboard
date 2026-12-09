import React from 'react';
import './Track.css';

function Track(props) {
    return (
        <div className="Track">
            <div className="Track-information">
                <h3>{props.track.name}</h3>
                <p>
                    Author: {props.track.username} | Duration:{' '}
                    {props.track.duration} | Category: {props.track.category}
                </p>
            </div>
            <audio></audio>
        </div>
    );
}

export default Track;
