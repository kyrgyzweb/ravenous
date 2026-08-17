import './SearchBar.css';

function SearchBar() {
    const sortByOptions = {
        'Best Match': 'best_match',
        'Highest Rated': 'rating',
        'Most Reviewed': 'review_count'
      };
      
    return (
        <div className="SearchBar">
            <div className="SearchBar-sort-options">
                <ul>
                {Object.entries(sortByOptions).map(([key, value]) => (
                <li key={key}>{value}</li>
              ))}
                </ul>
            </div>
            <div className="SearchBar-fields">
                <input type="text" placeholder="Search Businesses" />
                <input type="text" placeholder="Where?" />
            </div>
            <button className="SearchBar-submit">
                Let's Go
            </button>
        </div>
    )
}

export default SearchBar;