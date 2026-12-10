import React, { useCallback } from 'react';
import './Collection.css';
import TrackList from '../TrackList/TrackList';

function Collection(props) {
    const handleNameChange = useCallback(
        (event) => {
            props.onNameChange(event.target.value);
        },
        [props.onNameChange],
    );

    return (
        <div className="Collection">
            <input onChange={handleNameChange} defaultValue={'New Collection'} />
            <TrackList
                tracks={props.collectionTracks}
                isRemoval={true}
                onRemove={props.onRemove}
            />
            <button className="Collection.save" onClick={props.onSave}>
                Bookmark Sounds
            </button>
        </div>
    );
}

export default Collection;
