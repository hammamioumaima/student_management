const StatCard = ({ title, value, color, icon }) => (
  <div style={{
    background: '#fff',
    borderRadius: '12px',
    padding: '20px 24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    borderLeft: `5px solid ${color}`,
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flex: 1,
    minWidth: '160px',
  }}>
    <div style={{ fontSize: '2rem' }}>{icon}</div>
    <div>
      <div style={{ fontSize: '2rem', fontWeight: '700', color: color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '4px' }}>{title}</div>
    </div>
  </div>
);

const StatsBar = ({ stats }) => {
  if (!stats) return null;
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '28px' }}>
      <StatCard title="Total Students" value={stats.total} color="#4361ee" icon="🎓" />
      <StatCard title="Active" value={stats.active} color="#2dc653" icon="✅" />
      <StatCard title="Graduated" value={stats.graduated} color="#f77f00" icon="🏆" />
      <StatCard title="Inactive" value={stats.inactive} color="#e63946" icon="⏸️" />
      <StatCard title="Avg GPA" value={stats.avgGpa} color="#7b2d8b" icon="📊" />
    </div>
  );
};

export default StatsBar;
