import React, { useCallback } from 'react';
import './Track.css';

function Track(props) {
    const addTrack = useCallback(() => {
        props.onAdd(props.track);
    }, [props.onAdd, props.track]);

    const removeTrack = useCallback(() => {
        props.onRemove(props.track);
    }, [props.onRemove, props.track]);

    const renderAction = () => {
        if (props.isRemoval) {
            return (
                <button className="Track-action" onClick={removeTrack}>
                    -
                </button>
            );
        }
        return (
            <button className="Track-action" onClick={addTrack}>
                +
            </button>
        );
    };

    return (
        <div className="Track">
            <div className="Track-information">
                <h3>
                    <a
                        href={props.track.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="Track-link">
                        {props.track.name}
                    </a>
                </h3>
                <p>
                    Author: {props.track.author} | Duration:{' '}
                    {props.track.duration} | Category: {props.track.category} |
                    License: {props.track.license}
                </p>
                {props.track.previewUrl && (
                    <audio controls preload="none" src={props.track.previewUrl}>
                        Your browser does not support audio previews.
                    </audio>
                )}
            </div>
            {renderAction()}
        </div>
    );
}

export default Track;
