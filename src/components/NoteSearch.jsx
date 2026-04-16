import React from 'react';

class NoteSearch extends React.Component {
  render() {
    const { onSearch, searchKeyword } = this.props;
    return (
      <div className='note-search' data-testid='note-search'>
        <input
          type='text'
          placeholder='Cari berdasarkan judul...'
          data-testid='note-search-input'
          value={searchKeyword}
          onChange={(event) => onSearch(event.target.value)}
        />
        {searchKeyword && (
          <button
            className='note-search__clear'
            onClick={() => {
              onSearch('');
            }}
          >
            x
          </button>
        )}
      </div>
    );
  }
}

export default NoteSearch;
