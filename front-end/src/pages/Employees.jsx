import { useEffect, useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import EmployeeForm, { emptyForm } from '../components/EmployeeForm';

function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-RW');
}

function formatSalary(n) {
  return new Intl.NumberFormat('en-RW', { style: 'currency', currency: 'RWF' }).format(n);
}

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [empRes, postRes] = await Promise.all([
        api.get('/employees'),
        api.get('/posts'),
      ]);
      setEmployees(empRes.data);
      setPosts(postRes.data);
    } catch {
      setError('Failed to load employees.');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function openCreate() {
    setEditingId(null);
    setForm({ ...emptyForm, PostID: posts[0]?.PostID || '' });
    setShowForm(true);
  }

  function openEdit(emp) {
    setEditingId(emp.EmployeeID);
    setForm({
      PostID: String(emp.PostID),
      FirstName: emp.FirstName,
      LastName: emp.LastName,
      Gender: emp.Gender,
      DateOfBirth: emp.DateOfBirth?.slice(0, 10) || '',
      Email: emp.Email,
      PhoneNumber: emp.PhoneNumber,
      Position: emp.Position,
      HireDate: emp.HireDate?.slice(0, 10) || '',
      Salary: emp.Salary,
      Status: emp.Status,
      Department: emp.Department,
      Address: emp.Address,
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const payload = {
      ...form,
      PostID: Number(form.PostID),
      Salary: Number(form.Salary),
    };
    try {
      if (editingId) {
        await api.put(`/employees/${editingId}`, payload);
      } else {
        await api.post('/employees', payload);
      }
      setShowForm(false);
      setForm({ ...emptyForm });
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed.');
    }
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete employee ${name}?`)) return;
    try {
      await api.delete(`/employees/${id}`);
      await loadData();
    } catch {
      setError('Delete failed.');
    }
  }

  const filtered = employees.filter((e) => {
    const q = search.toLowerCase();
    return (
      e.FirstName.toLowerCase().includes(q) ||
      e.LastName.toLowerCase().includes(q) ||
      e.Email.toLowerCase().includes(q) ||
      e.Department.toLowerCase().includes(q)
    );
  });

  return (
    <Layout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Employee Management</h2>
          <p className="text-sm text-slate-500">Register and manage company employees</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-400"
        >
          + Register Employee
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {showForm && (
        <div className="mb-8 rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-100">
          <h3 className="mb-4 text-lg font-semibold">
            {editingId ? 'Edit Employee' : 'Register New Employee'}
          </h3>
          <EmployeeForm
            form={form}
            posts={posts}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
            submitLabel={editingId ? 'Update Employee' : 'Register Employee'}
          />
        </div>
      )}

      <div className="mb-4">
        <input
          type="search"
          placeholder="Search by name, email, or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
        />
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-md ring-1 ring-slate-100">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading employees...</p>
        ) : filtered.length === 0 ? (
          <p className="p-8 text-center text-slate-500">No employees found.</p>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Post</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Salary</th>
                <th className="px-4 py-3">Hire Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((emp) => (
                <tr key={emp.EmployeeID} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{emp.FirstName} {emp.LastName}</p>
                    <p className="text-xs text-slate-500">{emp.Email}</p>
                  </td>
                  <td className="px-4 py-3">{emp.PostName}</td>
                  <td className="px-4 py-3">{emp.Department}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        emp.Status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : emp.Status === 'On Leave'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {emp.Status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{formatSalary(emp.Salary)}</td>
                  <td className="px-4 py-3">{formatDate(emp.HireDate)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(emp)}
                      className="mr-2 text-amber-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(emp.EmployeeID, `${emp.FirstName} ${emp.LastName}`)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}
