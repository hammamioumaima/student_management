const statusColor = {
  Active: { bg: '#e6f9ee', color: '#2dc653' },
  Inactive: { bg: '#fff0f0', color: '#e63946' },
  Graduated: { bg: '#fff4e0', color: '#f77f00' },
};

const StudentTable = ({ students, onEdit, onDelete }) => {
  if (students.length === 0) {
    return (
      <div style={{
        background: '#fff', borderRadius: '14px', padding: '48px',
        textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', color: '#999',
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎓</div>
        <div style={{ fontSize: '1.1rem' }}>No students found. Add one above!</div>
      </div>
    );
  }

  return (
    <div style={{ background: '#fff', borderRadius: '14px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ background: '#4361ee', color: '#fff' }}>
              {['Student ID', 'Name', 'Email', 'Major', 'Year', 'GPA', 'Status', 'Actions'].map((h) => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontWeight: '600', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => {
              const sc = statusColor[s.status] || statusColor.Active;
              return (
                <tr key={s._id} style={{ background: idx % 2 === 0 ? '#fff' : '#f9faff', borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px 16px', fontWeight: '600', color: '#4361ee' }}>{s.studentId}</td>
                  <td style={{ padding: '12px 16px', fontWeight: '500' }}>{s.firstName} {s.lastName}</td>
                  <td style={{ padding: '12px 16px', color: '#555' }}>{s.email}</td>
                  <td style={{ padding: '12px 16px' }}>{s.major}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'center' }}>Year {s.year}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'center', fontWeight: '600' }}>{s.gpa}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      background: sc.bg, color: sc.color, padding: '4px 10px',
                      borderRadius: '20px', fontWeight: '600', fontSize: '0.8rem',
                    }}>
                      {s.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => onEdit(s)} style={{
                        background: '#e8eeff', color: '#4361ee', border: 'none',
                        padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                      }}>
                        ✏️ Edit
                      </button>
                      <button onClick={() => onDelete(s._id, `${s.firstName} ${s.lastName}`)} style={{
                        background: '#ffe0e0', color: '#e63946', border: 'none',
                        padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                      }}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
