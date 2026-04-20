import { useState, useEffect } from 'react';

const EMPTY_FORM = {
  firstName: '', lastName: '', email: '', studentId: '',
  major: '', year: 1, gpa: 0, status: 'Active',
};

const inputStyle = {
  width: '100%', padding: '10px 12px', border: '1px solid #ddd',
  borderRadius: '8px', fontSize: '0.95rem', boxSizing: 'border-box',
  outline: 'none', transition: 'border 0.2s',
};
const labelStyle = { fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '4px', display: 'block' };

const StudentForm = ({ onSubmit, editingStudent, onCancel }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        firstName: editingStudent.firstName,
        lastName: editingStudent.lastName,
        email: editingStudent.email,
        studentId: editingStudent.studentId,
        major: editingStudent.major,
        year: editingStudent.year,
        gpa: editingStudent.gpa,
        status: editingStudent.status,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit(form);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: '#fff', borderRadius: '14px', padding: '28px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.10)', marginBottom: '28px',
    }}>
      <h2 style={{ margin: '0 0 20px', fontSize: '1.2rem', color: '#4361ee' }}>
        {editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}
      </h2>

      {error && (
        <div style={{ background: '#ffe0e0', color: '#c00', padding: '10px 14px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.9rem' }}>
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={labelStyle}>First Name *</label>
            <input style={inputStyle} name="firstName" value={form.firstName} onChange={handleChange} placeholder="e.g. Oumaima" required />
          </div>
          <div>
            <label style={labelStyle}>Last Name *</label>
            <input style={inputStyle} name="lastName" value={form.lastName} onChange={handleChange} placeholder="e.g. Hammami" required />
          </div>
          <div>
            <label style={labelStyle}>Email *</label>
            <input style={inputStyle} type="email" name="email" value={form.email} onChange={handleChange} placeholder="student@email.com" required />
          </div>
          <div>
            <label style={labelStyle}>Student ID *</label>
            <input style={inputStyle} name="studentId" value={form.studentId} onChange={handleChange} placeholder="e.g. STU-2024-001" required />
          </div>
          <div>
            <label style={labelStyle}>Major *</label>
            <input style={inputStyle} name="major" value={form.major} onChange={handleChange} placeholder="e.g. Computer Science" required />
          </div>
          <div>
            <label style={labelStyle}>Year (1–5) *</label>
            <input style={inputStyle} type="number" name="year" value={form.year} onChange={handleChange} min={1} max={5} required />
          </div>
          <div>
            <label style={labelStyle}>GPA (0–4)</label>
            <input style={inputStyle} type="number" name="gpa" value={form.gpa} onChange={handleChange} min={0} max={4} step={0.01} />
          </div>
          <div>
            <label style={labelStyle}>Status</label>
            <select style={inputStyle} name="status" value={form.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Graduated">Graduated</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button type="submit" disabled={loading} style={{
            background: '#4361ee', color: '#fff', border: 'none', padding: '11px 28px',
            borderRadius: '8px', fontWeight: '600', fontSize: '0.95rem', cursor: 'pointer',
          }}>
            {loading ? 'Saving...' : editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button type="button" onClick={onCancel} style={{
              background: '#f0f0f0', color: '#444', border: 'none', padding: '11px 22px',
              borderRadius: '8px', fontWeight: '600', fontSize: '0.95rem', cursor: 'pointer',
            }}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
