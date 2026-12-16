import React, { useState, useCallback } from 'react';
import './SearchBar.css';

function SearchBar(props) {
    const [term, setTerm] = useState('');

    const handleTermChange = useCallback((event) => {
        setTerm(event.target.value);
    }, []);

    const search = useCallback(
        (event) => {
            event.preventDefault();
            props.onSearch(term);
        },
        [props.onSearch, term],
    );

    return (
        <div className="SearchBar">
            <form className="SearchBar" onSubmit={search}>
                <input
                    placeholder="Enter keywords"
                    onChange={handleTermChange}
                    value={term}
                />
                <button className="SearchButton" type="submit">
                    SEARCH
                </button>
            </form>
        </div>
    );
}

export default SearchBar;
