import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Plus, Trash2, Edit3, Search, UserCheck } from 'lucide-react';

const DepartmentsManager = () => {
    const [departments, setDepartments] = useState(() => {
        const saved = localStorage.getItem('cms_departments');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: 'Mechanical Engineering', code: 'ME', head: 'Dr. Robert Brown' },
            { id: 2, name: 'Computer Science & Engineering', code: 'CSE', head: 'Prof. Jaffer' },
            { id: 3, name: 'Civil Engineering', code: 'CE', head: 'Dr. Michael Wilson' },
            { id: 4, name: 'Electrical & Electronics Engineering', code: 'EEE', head: 'Dr. Emily Davis' },
            { id: 5, name: 'Metallurgy', code: 'MET', head: 'Dr. James Johnson' }
        ];
    });

    React.useEffect(() => {
        localStorage.setItem('cms_departments', JSON.stringify(departments));
    }, [departments]);

    const BRANCH_PRESETS = [
        { name: 'Computer Science & Engineering', code: 'CSE' },
        { name: 'Mechanical Engineering', code: 'ME' },
        { name: 'Civil Engineering', code: 'CE' },
        { name: 'Electrical & Electronics Engineering', code: 'EEE' },
        { name: 'Electronics & Communication Engineering', code: 'ECE' },
        { name: 'Metallurgy', code: 'MET' },
        { name: 'Information Technology', code: 'IT' },
        { name: 'Artificial Intelligence', code: 'AI' }
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingDept, setEditingDept] = useState(null);
    const [formData, setFormData] = useState({ name: '', code: '', head: '', branch: '' });

    const filteredDepts = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleOpenAdd = () => {
        setEditingDept(null);
        setFormData({ name: '', code: '', head: '', branch: '' });
        setShowModal(true);
    };

    const handleOpenEdit = (dept) => {
        setEditingDept(dept);
        setFormData({ name: dept.name, code: dept.code, head: dept.head });
        setShowModal(true);
    };

    const handleDeleteDept = (id) => {
        if (window.confirm('Are you sure you want to delete this department?')) {
            setDepartments(departments.filter(d => d.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingDept) {
            setDepartments(departments.map(d =>
                d.id === editingDept.id ? { ...d, ...formData } : d
            ));
        } else {
            setDepartments([
                ...departments,
                {
                    id: Date.now(),
                    ...formData
                }
            ]);
        }
        setShowModal(false);
    };

    // Helper to get HOD name from centralized registry
    const getResolvedHOD = (deptCode) => {
        const hods = JSON.parse(localStorage.getItem('cms_hods') || '[]');
        const hod = hods.find(h => h.code.toUpperCase() === deptCode.toUpperCase());
        return hod ? hod.name : 'Not Assigned';
    };

    return (
        <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ position: 'relative', width: '350px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search departments..."
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 2.5rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: 'white'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleOpenAdd}
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
                >
                    <Plus size={20} /> Add New Department
                </button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '24px', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>Department Name</th>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>Code</th>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>Head of Department</th>
                            <th style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--text-muted)', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDepts.map((dept) => (
                            <tr key={dept.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div className="icon-box primary" style={{ marginBottom: 0, padding: '0.5rem' }}>
                                            <Building2 size={18} />
                                        </div>
                                        <span style={{ fontWeight: '600' }}>{dept.name}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' }}>
                                        {dept.code}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span style={{
                                            fontWeight: '600',
                                            color: (dept.head || getResolvedHOD(dept.code)) === 'Not Assigned' ? 'var(--danger)' : 'inherit'
                                        }}>
                                            {dept.head || getResolvedHOD(dept.code)}
                                        </span>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => handleOpenEdit(dept)}
                                            style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.5rem' }}>
                                            <Edit3 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteDept(dept.id)}
                                            style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.5rem' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)'
                }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card"
                        style={{ width: '450px', padding: '2.5rem', textAlign: 'left', alignItems: 'flex-start' }}
                    >
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{editingDept ? 'Edit Department' : 'Add New Department'}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{editingDept ? 'Update the details for this department.' : 'Enter the details to initialize a new academic department.'}</p>

                        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                            <div className="form-group">
                                <label>Select Academic Branch</label>
                                <select
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        background: 'white',
                                        fontSize: '0.9rem',
                                        fontWeight: '600'
                                    }}
                                    value={formData.branch}
                                    onChange={(e) => {
                                        const selected = BRANCH_PRESETS.find(b => b.name === e.target.value);
                                        if (selected) {
                                            setFormData({
                                                ...formData,
                                                branch: selected.name,
                                                name: selected.name,
                                                code: selected.code
                                            });
                                        } else {
                                            setFormData({ ...formData, branch: e.target.value });
                                        }
                                    }}
                                >
                                    <option value="">-- Choose a Branch --</option>
                                    {BRANCH_PRESETS.map(b => (
                                        <option key={b.code} value={b.name}>{b.name}</option>
                                    ))}
                                    <option value="Other">Other / Custom</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Department Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Mechanical Engineering"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Department Code</label>
                                <input
                                    type="text"
                                    placeholder="e.g. ME"
                                    required
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                />
                            </div>
                            <div className="form-group">
                                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    Head of Department
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, head: getResolvedHOD(formData.code) })}
                                        style={{
                                            fontSize: '0.7rem',
                                            color: 'var(--primary)',
                                            fontWeight: '700',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            textDecoration: 'underline'
                                        }}
                                    >
                                        AUTO-FILL FROM REGISTRY
                                    </button>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <UserCheck size={18} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--text-muted)'
                                    }} />
                                    <input
                                        type="text"
                                        placeholder="Enter HOD Name"
                                        style={{
                                            paddingLeft: '2.5rem',
                                            color: formData.head === 'Not Assigned' ? 'var(--danger)' : 'var(--text-main)',
                                            fontWeight: '700'
                                        }}
                                        value={formData.head}
                                        onChange={(e) => setFormData({ ...formData, head: e.target.value })}
                                    />
                                </div>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                                    You can manually enter the HOD name or use the auto-fill option to pull from the HOD Registry.
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', width: '100%' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    style={{ flex: 1, padding: '0.75rem', backgroundColor: '#f1f5f9', border: 'none', borderRadius: '9999px', fontWeight: '600', color: 'var(--text-muted)' }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    style={{ flex: 1, padding: '0.75rem' }}
                                >
                                    {editingDept ? 'Save Changes' : 'Create Department'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default DepartmentsManager;
