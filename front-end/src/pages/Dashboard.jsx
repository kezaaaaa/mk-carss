import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, active: 0, departments: 0 });

  useEffect(() => {
    api.get('/employees').then(({ data }) => {
      const active = data.filter((e) => e.Status === 'Active').length;
      const departments = new Set(data.map((e) => e.Department)).size;
      setStats({ total: data.length, active, departments });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Employees', value: stats.total, color: 'bg-blue-500' },
    { label: 'Active Employees', value: stats.active, color: 'bg-emerald-500' },
    { label: 'Departments', value: stats.departments, color: 'bg-violet-500' },
  ];

  return (
    <Layout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Welcome, {user?.firstName}
        </h2>
        <p className="text-slate-600">
          Manage MK CARS employees from HUYE District headquarters.
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-100"
          >
            <div className={`mb-3 inline-flex rounded-lg ${card.color} px-3 py-1 text-xs font-semibold text-white`}>
              HR
            </div>
            <p className="text-3xl font-bold text-slate-900">{card.value}</p>
            <p className="text-sm text-slate-500">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-100">
        <h3 className="text-lg font-semibold">Quick Actions</h3>
        <p className="mt-1 text-sm text-slate-500">Register and manage company employees.</p>
        <Link
          to="/employees"
          className="mt-4 inline-flex rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-400"
        >
          Go to Employee Management
        </Link>
      </div>
    </Layout>
  );
}
