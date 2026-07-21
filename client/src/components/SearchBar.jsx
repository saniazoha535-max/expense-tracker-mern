import "../styles/SearchBar.css";
function SearchBar({ searchText, setSearchText,selectedCategory,
  setSelectedCategory,selectedSort,
  setSelectedSort, }) {
  return (
    <div className="search-bar">
    <input
      type="text"
      placeholder="Search expenses..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
    />
    <select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
>
  <option value="All">All</option>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Shopping">Shopping</option>
  <option value="Bills">Bills</option>
  <option value="Entertainment">Entertainment</option>
  <option value="Others">Others</option>
</select>
<select
  value={selectedSort}
  onChange={(e) => setSelectedSort(e.target.value)}
>
  <option value="latest">Latest</option>
  <option value="oldest">Oldest</option>
  <option value="highest">Highest Amount</option>
  <option value="lowest">Lowest Amount</option>
  <option value="az">A-Z</option>
  <option value="za">Z-A</option>
</select>
</div>
  );
}

export default SearchBar;