const SearchBar = ({ search, setSearch, statusFilter, setStatusFilter, yearFilter, setYearFilter }) => (
  <div style={{
    background: '#fff', borderRadius: '12px', padding: '16px 20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '20px',
    display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center',
  }}>
    <input
      style={{
        flex: 2, minWidth: '200px', padding: '10px 14px', border: '1px solid #ddd',
        borderRadius: '8px', fontSize: '0.95rem', outline: 'none',
      }}
      placeholder="🔍  Search by name, email or ID..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <select
      style={{ flex: 1, minWidth: '140px', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
    >
      <option value="">All Statuses</option>
      <option value="Active">Active</option>
      <option value="Inactive">Inactive</option>
      <option value="Graduated">Graduated</option>
    </select>
    <select
      style={{ flex: 1, minWidth: '120px', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
      value={yearFilter}
      onChange={(e) => setYearFilter(e.target.value)}
    >
      <option value="">All Years</option>
      {[1, 2, 3, 4, 5].map((y) => (
        <option key={y} value={y}>Year {y}</option>
      ))}
    </select>
    {(search || statusFilter || yearFilter) && (
      <button
        onClick={() => { setSearch(''); setStatusFilter(''); setYearFilter(''); }}
        style={{
          background: '#f0f0f0', color: '#666', border: 'none', padding: '10px 16px',
          borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem',
        }}
      >
        ✕ Clear
      </button>
    )}
  </div>
);

export default SearchBar;
