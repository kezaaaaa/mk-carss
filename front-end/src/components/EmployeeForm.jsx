const emptyForm = {
  PostID: '',
  FirstName: '',
  LastName: '',
  Gender: 'Male',
  DateOfBirth: '',
  Email: '',
  PhoneNumber: '',
  Position: '',
  HireDate: '',
  Salary: '',
  Status: 'Active',
  Department: '',
  Address: '',
};

export { emptyForm };

export default function EmployeeForm({ form, posts, onChange, onSubmit, onCancel, submitLabel }) {
  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">First Name *</label>
          <input required className={inputClass} name="FirstName" value={form.FirstName} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Last Name *</label>
          <input required className={inputClass} name="LastName" value={form.LastName} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Gender *</label>
          <select required className={inputClass} name="Gender" value={form.Gender} onChange={onChange}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Date of Birth *</label>
          <input required type="date" className={inputClass} name="DateOfBirth" value={form.DateOfBirth} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email *</label>
          <input required type="email" className={inputClass} name="Email" value={form.Email} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Phone *</label>
          <input required className={inputClass} name="PhoneNumber" value={form.PhoneNumber} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Post *</label>
          <select required className={inputClass} name="PostID" value={form.PostID} onChange={onChange}>
            <option value="">Select post</option>
            {posts.map((p) => (
              <option key={p.PostID} value={p.PostID}>{p.PostName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Position *</label>
          <input required className={inputClass} name="Position" value={form.Position} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Hire Date *</label>
          <input required type="date" className={inputClass} name="HireDate" value={form.HireDate} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Salary (RWF) *</label>
          <input required type="number" min="0" step="0.01" className={inputClass} name="Salary" value={form.Salary} onChange={onChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Status *</label>
          <select required className={inputClass} name="Status" value={form.Status} onChange={onChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Department *</label>
          <input required className={inputClass} name="Department" value={form.Department} onChange={onChange} />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium">Address *</label>
          <input required className={inputClass} name="Address" value={form.Address} onChange={onChange} />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className="rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-5 py-2 text-sm hover:bg-slate-50">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
