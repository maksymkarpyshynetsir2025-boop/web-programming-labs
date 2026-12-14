function SearchInput({ value = '', onChange, placeholder = 'Пошук комахи…' }) {
  return (
    <input
      className="search"
      type="search"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
}

export default SearchInput;