import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';

function StatPill({ label, value, className }) {
  return (
    <div className={`rounded-xl p-4 ring-1 ring-slate-100 ${className || 'bg-white'}`}>
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

export default function Reports() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/reports/departments');
      setRows(data);
      setSelected(data[0]?.Department || null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load reports.');
    } finally {
      setLoading(false);
    }
  }

  const selectedRow = useMemo(() => {
    if (!selected) return null;
    return rows.find((r) => r.Department === selected) || null;
  }, [rows, selected]);

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Reports</h2>
        <p className="text-sm text-slate-500">
          Click a department to view total employees and status breakdown.
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl bg-white p-4 shadow-md ring-1 ring-slate-100">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">Departments</h3>
            <button
              type="button"
              onClick={load}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500">Loading...</p>
          ) : rows.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No departments found.</p>
          ) : (
            <ul className="space-y-2">
              {rows.map((r) => {
                const active = r.Department === selected;
                return (
                  <li key={r.Department}>
                    <button
                      type="button"
                      onClick={() => setSelected(r.Department)}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                        active
                          ? 'bg-amber-100 text-slate-900 ring-1 ring-amber-200'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium">{r.Department}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                          Total: {r.total}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-600">
                        <span>Active: {r.active}</span>
                        <span>Inactive: {r.inactive}</span>
                        <span>On Leave: {r.onLeave}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-100">
            <h3 className="text-lg font-semibold">Department Summary</h3>
            <p className="mt-1 text-sm text-slate-500">
              {selected ? (
                <>
                  Selected: <span className="font-semibold text-slate-800">{selected}</span>
                </>
              ) : (
                'Select a department to view details.'
              )}
            </p>

            {!selectedRow ? (
              <p className="py-10 text-center text-sm text-slate-500">No department selected.</p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatPill label="Total Employees" value={selectedRow.total} className="bg-slate-50" />
                <StatPill label="Active" value={selectedRow.active} className="bg-emerald-50" />
                <StatPill label="Inactive" value={selectedRow.inactive} className="bg-slate-100" />
                <StatPill label="On Leave" value={selectedRow.onLeave} className="bg-amber-50" />
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

