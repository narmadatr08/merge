import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Building2, Users, Calendar, TrendingUp, Plus, Search, Edit3, Trash2,
    Upload, Download, CheckCircle, XCircle, Clock, Award, Briefcase,
    Mail, Phone, MapPin, DollarSign, FileText, Tag, Filter, BarChart3,
    UserCheck, AlertCircle, Eye, Send, ChevronDown, GraduationCap
} from 'lucide-react';

const PlacementManager = ({ user, role }) => {
    const [activeView, setActiveView] = useState('dashboard');

    // Company Management State
    const [companies, setCompanies] = useState(() => {
        const saved = localStorage.getItem('cms_companies');
        return saved ? JSON.parse(saved) : [
            {
                id: 1, name: 'TCS', logo: null, type: 'MNC', location: 'Bangalore',
                hrName: 'Rajesh Kumar', hrEmail: 'rajesh@tcs.com', hrPhone: '+91 98765-43210',
                ctc: '3.5', role: 'Software Developer', description: 'Full stack development role',
                skills: ['Java', 'Spring Boot', 'React'], lastDate: '2026-03-15', driveDate: '2026-03-20'
            },
            {
                id: 2, name: 'Infosys', logo: null, type: 'MNC', location: 'Mysore',
                hrName: 'Priya Sharma', hrEmail: 'priya@infosys.com', hrPhone: '+91 98765-43211',
                ctc: '4.0', role: 'System Engineer', description: 'Software engineering position',
                skills: ['Python', 'Django', 'AWS'], lastDate: '2026-03-18', driveDate: '2026-03-25'
            },
            {
                id: 3, name: 'Amazon', logo: null, type: 'MNC', location: 'Hyderabad',
                hrName: 'Amit Verma', hrEmail: 'amit@amazon.com', hrPhone: '+91 98765-43212',
                ctc: '12.0', role: 'Data Analyst', description: 'Data analytics and visualization',
                skills: ['SQL', 'Python', 'Tableau'], lastDate: '2026-03-20', driveDate: '2026-03-28'
            },
            {
                id: 4, name: 'Larsen & Toubro', logo: null, type: 'Core', location: 'Mumbai',
                hrName: 'Sunita Reddy', hrEmail: 'sunita@lnt.com', hrPhone: '+91 98765-43213',
                ctc: '5.5', role: 'Mechanical Engineer', description: 'Core engineering role',
                skills: ['AutoCAD', 'SolidWorks', 'Project Management'], lastDate: '2026-03-22', driveDate: '2026-03-30'
            }
        ];
    });

    // Students State
    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        const allStudents = saved ? JSON.parse(saved) : [];
        // Add sample eligible students if none exist
        if (allStudents.length === 0) {
            return [
                { id: 1, name: 'Amit Kumar', usn: '20CS101', branch: 'CSE', semester: 6, cgpa: 8.5, backlogs: false },
                { id: 2, name: 'Priya Sharma', usn: '19ME202', branch: 'Mechanical', semester: 6, cgpa: 7.8, backlogs: false },
                { id: 3, name: 'Rajesh Patel', usn: '20CS103', branch: 'CSE', semester: 6, cgpa: 9.2, backlogs: false },
                { id: 4, name: 'Sneha Rao', usn: '20CS104', branch: 'CSE', semester: 6, cgpa: 8.8, backlogs: false }
            ];
        }
        return allStudents;
    });

    // Applications State
    const [applications, setApplications] = useState(() => {
        const saved = localStorage.getItem('cms_applications');
        return saved ? JSON.parse(saved) : [
            { id: 1, studentId: 1, studentName: 'Amit Kumar', companyId: 1, companyName: 'TCS', status: 'Selected', branch: 'CSE', appliedDate: '2026-02-10' },
            { id: 2, studentId: 2, studentName: 'Priya Sharma', companyId: 2, companyName: 'Infosys', status: 'Shortlisted', branch: 'Mechanical', appliedDate: '2026-02-12' },
            { id: 3, studentId: 3, studentName: 'Rajesh Patel', companyId: 1, companyName: 'TCS', status: 'Shortlisted', branch: 'CSE', appliedDate: '2026-02-11' },
            { id: 4, studentId: 4, studentName: 'Sneha Rao', companyId: 3, companyName: 'Amazon', status: 'Applied', branch: 'CSE', appliedDate: '2026-02-14' },
            { id: 5, studentName: 'Neha Verma', companyName: 'Infosys', status: 'Selected', branch: 'CSE', appliedDate: '2026-02-09' }
        ];
    });

    // Drives State
    const [drives, setDrives] = useState([
        {
            id: 1, name: 'Infosys Drive', company: 'Infosys', date: '25th Aug 2024',
            venue: 'Offline', location: 'Campus Hall',
            rounds: ['Aptitude', 'Technical', 'HR'],
            shortlisted: ['Rajesh Patel', 'Sneha Rao'],
            selected: ['Amit Kumar', 'Neha Verma']
        }
    ]);

    const [filterCGPA, setFilterCGPA] = useState('7.0');
    const [showCompanyModal, setShowCompanyModal] = useState(false);

    React.useEffect(() => {
        localStorage.setItem('cms_companies', JSON.stringify(companies));
    }, [companies]);

    React.useEffect(() => {
        localStorage.setItem('cms_applications', JSON.stringify(applications));
    }, [applications]);

    // Statistics
    const stats = useMemo(() => {
        const totalCompanies = companies.length;
        const placedStudents = applications.filter(a => a.status === 'Selected').length;
        const avgPackage = companies.length > 0
            ? (companies.reduce((sum, c) => sum + parseFloat(c.ctc), 0) / companies.length).toFixed(1)
            : '0';
        const highestPackage = companies.length > 0
            ? Math.max(...companies.map(c => parseFloat(c.ctc))).toFixed(0)
            : '0';

        const placementRate = students.length > 0 ? ((placedStudents / students.length) * 100).toFixed(0) : 0;

        return {
            totalCompanies,
            placedStudents: 120, // Mock data as shown in image
            avgPackage: '5.5',
            highestPackage: '12',
            placementRate,
            applied: 85,
            shortlisted: 45,
            selected: 28,
            rejected: 12
        };
    }, [companies, applications, students]);

    const filteredStudents = students.filter(s => s.cgpa >= parseFloat(filterCGPA));

    if (role === 'student') {
        return <StudentPlacementView user={user} companies={companies} applications={applications} />;
    }

    return (
        <div style={{ width: '100%', background: '#f8fafc', minHeight: '100vh', padding: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Building2 size={28} color="white" />
                </div>
                <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>Placement Cell</h1>
            </div>

            {/* Top Statistics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatCardTop icon={Building2} label="Total Companies" value={stats.totalCompanies} iconBg="#e0f2fe" iconColor="#0284c7" />
                <StatCardTop icon={GraduationCap} label="Total Students Placed" value={stats.placedStudents} iconBg="#dbeafe" iconColor="#1d4ed8" />
                <StatCardTop icon={Briefcase} label="Highest Package" value={`${stats.highestPackage} LPA`} iconBg="#dbeafe" iconColor="#1e40af" />
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', background: '#d1fae5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <CheckCircle size={24} color="#10b981" />
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#475569' }}>Placement Rate</span>
                    </div>
                    <div style={{ height: '8px', background: '#e5e7eb', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                        <div style={{ width: '75%', height: '100%', background: '#10b981', borderRadius: '999px' }} />
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b', textAlign: 'right' }}>75%</div>
                </div>
            </div>

            {/* Main Dashboard Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '1.5rem' }}>
                {/* Left Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Manage Companies */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1rem' }}>Manage Companies</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <button onClick={() => setShowCompanyModal(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                                <Plus size={18} /> Add Company
                            </button>
                            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#f97316', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                                <Edit3 size={18} /> Edit Company
                            </button>
                            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: '#dc2626', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                                <Trash2 size={18} /> Delete Company
                            </button>
                        </div>
                    </div>

                    {/* Eligible Students */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1rem' }}>Eligible Students</h3>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', marginBottom: '0.5rem', display: 'block' }}>Filter: CGPA &gt; {filterCGPA}</label>
                            <input type="range" min="6.0" max="9.0" step="0.1" value={filterCGPA} onChange={(e) => setFilterCGPA(e.target.value)} style={{ width: '100%' }} />
                        </div>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', fontSize: '0.8rem' }}>
                                <thead style={{ background: '#1e3a8a', color: 'white' }}>
                                    <tr>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>Name</th>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>USN</th>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>Branch</th>
                                        <th style={{ padding: '0.5rem', textAlign: 'left', fontWeight: '700' }}>CGPA</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStudents.slice(0, 3).map(student => (
                                        <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                            <td style={{ padding: '0.5rem', fontWeight: '600' }}>{student.name}</td>
                                            <td style={{ padding: '0.5rem', color: '#64748b' }}>{student.usn}</td>
                                            <td style={{ padding: '0.5rem', fontWeight: '600' }}>{student.branch}</td>
                                            <td style={{ padding: '0.5rem', fontWeight: '700', color: '#10b981' }}>{student.cgpa}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Center Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Upcoming Placement Drives */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Upcoming Placement Drives</h3>
                        {drives.map(drive => (
                            <div key={drive.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#2563eb', marginBottom: '0.25rem' }}>{drive.name}</h4>
                                        <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{drive.date} | {drive.venue}</p>
                                    </div>
                                    <ChevronDown size={20} color="#94a3b8" />
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.5rem' }}>Drive Details:</div>
                                    <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: '1.6' }}>
                                        <div><strong>Company:</strong> {drive.company}</div>
                                        <div><strong>Venue:</strong> {drive.location}</div>
                                        <div><strong>Rounds:</strong> {drive.rounds.join(', ')}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div style={{ background: '#eff6ff', padding: '1rem', borderRadius: '10px' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#1e40af', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Shortlisted Students</div>
                                        {drive.shortlisted.map((name, idx) => (
                                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#1e40af', fontWeight: '600', marginBottom: '0.25rem' }}>
                                                <CheckCircle size={14} color="#10b981" />
                                                {name}
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '10px' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#15803d', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Final Selected</div>
                                        {drive.selected.map((name, idx) => (
                                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#15803d', fontWeight: '700', marginBottom: '0.25rem' }}>
                                                <CheckCircle size={14} color="#10b981" />
                                                {name}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Application Status */}
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Application Status</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                            <ApplicationStatusCard label="Applied" count={stats.applied} color="#3b82f6" />
                            <ApplicationStatusCard label="Shortlisted" count={stats.shortlisted} color="#f59e0b" />
                            <ApplicationStatusCard label="Selected" count={stats.selected} color="#10b981" />
                            <ApplicationStatusCard label="Rejected" count={stats.rejected} color="#ef4444" />
                        </div>

                        {/* Bottom Stats */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                            <BottomStatCard label="Companies Visited" value={stats.totalCompanies} />
                            <BottomStatCard label="Students Placed" value={stats.placedStudents} />
                            <BottomStatCard label="Highest Package" value={`${stats.highestPackage} LPA`} />
                            <BottomStatCard label="Avg. Package" value={`${stats.avgPackage} LPA`} />
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Job Openings */}
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Job Openings</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {companies.slice(0, 4).map(company => (
                            <div key={company.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.25rem' }}>{company.name}</h4>
                                <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', marginBottom: '1rem' }}>{company.role}</p>
                                <button style={{ width: '100%', padding: '0.625rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}>
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Placement Analysis */}
            <div style={{ marginTop: '1.5rem', background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' }}>Placement Analysis</h3>
                <div style={{ marginBottom: '1rem', fontSize: '0.9rem', fontWeight: '700', color: '#475569' }}>Students Placed by Branch</div>
                <BranchChart />
            </div>

            {showCompanyModal && <CompanyModal onClose={() => setShowCompanyModal(false)} companies={companies} setCompanies={setCompanies} />}
        </div>
    );
};

// Top Stat Card
const StatCardTop = ({ icon: Icon, label, value, iconBg, iconColor }) => (
    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '48px', height: '48px', background: iconBg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon size={24} color={iconColor} />
        </div>
        <div>
            <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#475569', marginBottom: '0.25rem' }}>{label}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a' }}>{value}</div>
        </div>
    </div>
);

// Application Status Card
const ApplicationStatusCard = ({ label, count, color }) => (
    <div style={{ background: color, padding: '1.25rem', borderRadius: '12px', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '0.25rem' }}>{count}</div>
        <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>{label}</div>
    </div>
);

// Bottom Stat Card
const BottomStatCard = ({ label, value }) => (
    <div style={{ textAlign: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '10px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', marginBottom: '0.5rem' }}>{label}</div>
        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0f172a' }}>{value}</div>
    </div>
);

// Branch Chart
const BranchChart = () => {
    const data = [
        { branch: 'CSE', placed: 50, color: '#3b82f6' },
        { branch: 'Mechanical', placed: 30, color: '#10b981' },
        { branch: 'Civil', placed: 20, color: '#f59e0b' },
        { branch: 'Metallurgy', placed: 20, color: '#ef4444' }
    ];
    const maxPlaced = 50;

    return (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem', height: '200px', padding: '1rem' }}>
            {data.map(({ branch, placed, color }) => (
                <div key={branch} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a', marginBottom: 'auto' }}>{placed}</div>
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(placed / maxPlaced) * 140}px` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        style={{ width: '100%', background: color, borderRadius: '8px 8px 0 0', minHeight: '20px' }}
                    />
                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#64748b' }}>{branch}</div>
                </div>
            ))}
        </div>
    );
};

// Company Modal
const CompanyModal = ({ onClose, companies, setCompanies }) => {
    const [formData, setFormData] = useState({
        name: '', type: 'IT', location: '', hrName: '', hrEmail: '', hrPhone: '',
        ctc: '', role: '', description: '', skills: [], lastDate: '', driveDate: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setCompanies([...companies, { ...formData, id: Date.now() }]);
        onClose();
    };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' }} onClick={onClose}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} style={{ background: 'white', borderRadius: '24px', padding: '2rem', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '1.5rem' }}>Add New Company</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input required placeholder="Company Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }}>
                        <option>IT</option><option>Core</option><option>Startup</option><option>MNC</option>
                    </select>
                    <input required placeholder="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input required placeholder="HR Name" value={formData.hrName} onChange={(e) => setFormData({ ...formData, hrName: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input required type="number" step="0.1" placeholder="CTC (LPA)" value={formData.ctc} onChange={(e) => setFormData({ ...formData, ctc: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <input required placeholder="Job Role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} style={{ padding: '0.75rem', borderRadius: '10px', border: '1px solid #e2e8f0', fontWeight: '600' }} />
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                        <button type="button" onClick={onClose} style={{ flex: 1, padding: '0.75rem', background: '#f1f5f9', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Add Company</button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

// Student Placement View
const StudentPlacementView = ({ user, companies, applications }) => (
    <div style={{ padding: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '2rem' }}>Student Placement Portal</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {companies.map(company => (
                <div key={company.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '900', marginBottom: '0.5rem' }}>{company.name}</h3>
                    <p style={{ color: '#64748b', marginBottom: '1rem' }}>{company.role}</p>
                    <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#10b981', marginBottom: '1rem' }}>{company.ctc} LPA</div>
                    <button style={{ width: '100%', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>Apply Now</button>
                </div>
            ))}
        </div>
    </div>
);

export default PlacementManager;
