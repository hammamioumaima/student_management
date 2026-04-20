import { useState, useEffect, useCallback } from 'react';
import { getStudents, createStudent, updateStudent, deleteStudent, getStats } from './api/studentApi';
import StatsBar from './components/StatsBar';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import SearchBar from './components/SearchBar';

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getStudents({ search, status: statusFilter, year: yearFilter });
      setStudents(res.data.data);
    } catch {
      showToast('Failed to load students', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, yearFilter]);

  const fetchStats = async () => {
    try {
      const res = await getStats();
      setStats(res.data.data);
    } catch {}
  };

  useEffect(() => { fetchStudents(); }, [fetchStudents]);
  useEffect(() => { fetchStats(); }, [students]);

  const handleSubmit = async (formData) => {
    if (editingStudent) {
      await updateStudent(editingStudent._id, formData);
      showToast('Student updated successfully!');
      setEditingStudent(null);
    } else {
      await createStudent(formData);
      showToast('Student added successfully!');
    }
    fetchStudents();
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await deleteStudent(id);
      showToast('Student deleted.');
      fetchStudents();
    } catch {
      showToast('Failed to delete student', 'error');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2ff', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{
        background: 'linear-gradient(135deg, #4361ee, #7b2d8b)',
        color: '#fff', padding: '20px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 4px 16px rgba(67,97,238,0.3)',
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>🎓 Student Management System</h1>
          <p style={{ margin: '4px 0 0', opacity: 0.8, fontSize: '0.9rem' }}>Manage students — Add, Edit, Delete, Search</p>
        </div>
        <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>MongoDB · Express · React · Node.js</div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
        <StatsBar stats={stats} />
        <StudentForm onSubmit={handleSubmit} editingStudent={editingStudent} onCancel={() => setEditingStudent(null)} />
        <SearchBar
          search={search} setSearch={setSearch}
          statusFilter={statusFilter} setStatusFilter={setStatusFilter}
          yearFilter={yearFilter} setYearFilter={setYearFilter}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#333' }}>
            📋 Students List{' '}
            <span style={{ background: '#4361ee', color: '#fff', padding: '2px 10px', borderRadius: '20px', fontSize: '0.8rem' }}>
              {students.length}
            </span>
          </h2>
          {loading && <span style={{ color: '#888', fontSize: '0.85rem' }}>Loading...</span>}
        </div>
        <StudentTable students={students} onEdit={setEditingStudent} onDelete={handleDelete} />
        <p style={{ textAlign: 'center', marginTop: '32px', color: '#aaa', fontSize: '0.8rem' }}>
          Student Management System · MongoDB · Express · React · Node.js
        </p>
      </div>

      {toast && (
        <div style={{
          position: 'fixed', bottom: '28px', right: '28px',
          background: toast.type === 'error' ? '#e63946' : '#2dc653',
          color: '#fff', padding: '14px 22px', borderRadius: '10px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)', fontWeight: '600', fontSize: '0.95rem', zIndex: 9999,
        }}>
          {toast.type === 'error' ? '❌' : '✅'} {toast.msg}
        </div>
      )}
    </div>
  );
}
