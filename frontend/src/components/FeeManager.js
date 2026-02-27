import React, { useState, useMemo } from 'react';
import { STUDENTS } from '../utils/studentData';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DollarSign, CheckCircle, Clock, Users, Search, Filter,
    ChevronDown, AlertCircle, TrendingUp, Download, RefreshCw, Printer, X
} from 'lucide-react';
import { getStudentProfile } from '../utils/studentData';

// ─── Number to Words Helper ──────────────────────────────────────────────────
const NumberToWords = (num) => {
    const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const inWords = (n) => {
        if (n < 20) return a[n];
        let s = b[Math.floor(n / 10)];
        if (n % 10 > 0) s += ' ' + a[n % 10];
        return s;
    };

    if (num === 0) return 'Zero';

    let words = '';
    if (num >= 100000) {
        const lakhs = Math.floor(num / 100000);
        words += inWords(lakhs) + ' Lakh ';
        num %= 100000;
    }
    if (num >= 1000) {
        words += inWords(Math.floor(num / 1000)) + ' Thousand ';
        num %= 1000;
    }
    if (num >= 100) {
        words += inWords(Math.floor(num / 100)) + ' Hundred ';
        num %= 100;
    }
    if (num > 0) {
        if (words !== '') words += 'and ';
        words += inWords(num);
    }
    return words.trim();
};

// ─── Receipt Modal Component ──────────────────────────────────────────────────
const ReceiptModal = ({ isOpen, onClose, fee }) => {
    if (!isOpen || !fee) return null;

    const studentProfile = getStudentProfile(fee.studentName);
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const amountInWords = NumberToWords(fee.amount);

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 10000, padding: '20px'
        }}>
            <div style={{
                background: 'white', padding: '30px', borderRadius: '16px',
                width: '100%', maxWidth: '850px', maxHeight: '95vh', overflowY: 'auto',
                position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
            }}>
                <button onClick={onClose} style={{
                    position: 'absolute', top: '20px', right: '20px',
                    border: 'none', background: '#f1f5f9', color: '#64748b',
                    width: '32px', height: '32px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.2s',
                    zIndex: 10
                }}>
                    <X size={20} />
                </button>

                <div id="receipt-print-area" style={{
                    fontFamily: "'Times New Roman', Times, serif",
                    border: '2px solid #000', padding: '25px', color: '#000',
                    background: '#fff', position: 'relative'
                }}>
                    {/* Header Structure */}
                    <div style={{ textAlign: 'center', marginBottom: '15px', border: '1px solid #000', padding: '10px' }}>
                        <div style={{ position: 'absolute', left: '40px', top: '40px' }}>
                            <div style={{ border: '1px solid #000', width: '70px', height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: '9px', textAlign: 'center', padding: '2px' }}>
                                <div style={{ borderBottom: '1px solid #000', width: '100%', paddingBottom: '2px', marginBottom: '2px' }}>T.E.H.R.D Trust</div>
                                <div style={{ fontWeight: 'bold', fontSize: '14px' }}>SGP</div>
                                <div style={{ fontSize: '7px' }}>ESTD: 1985</div>
                            </div>
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: 'bold', textDecoration: 'underline', marginBottom: '8px' }}>Student Copy</div>
                        <div style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.5px' }}>SANJAY GANDHI POLYTECHNIC,</div>
                        <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '5px' }}>BALLARI.</div>
                        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>( A UNIT OF TEHRD TRUST (R) )</div>
                        <div style={{ fontSize: '12px', fontWeight: '600' }}>"Vidya Soudha", Sanjay Gandhi Nagar, Ballari - 583104</div>
                        <div style={{ fontSize: '12px', fontWeight: 'bold' }}>Email:sgpbellary@gmail.com</div>
                        <div style={{ fontSize: '12px', fontWeight: 'bold' }}>GSTIN : 29AAATT5138N1ZW</div>
                        <div style={{ fontSize: '11px', textAlign: 'left', marginTop: '5px', fontWeight: 'bold' }}>Inst. Code No. 459</div>
                    </div>

                    {/* Receipt Identification */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid #000', borderBottom: '2px solid #000', padding: '8px 0', fontSize: '14px', fontWeight: 'bold' }}>
                        <div>No: {fee.id + 5700}</div>
                        <div style={{ fontSize: '18px', textDecoration: 'underline' }}>Fee Receipt</div>
                        <div>Date: {today}</div>
                    </div>

                    {/* Student Info Grid */}
                    <div style={{ marginTop: '15px' }}>
                        <table style={{ width: '100%', fontSize: '14px', borderCollapse: 'collapse' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '4px 0', width: '140px' }}>Student Name</td>
                                    <td style={{ padding: '4px 0', width: '15px' }}>:</td>
                                    <td style={{ padding: '4px 0', fontWeight: 'bold', borderBottom: '1px dotted #888' }}>{fee.studentName}</td>
                                    <td style={{ padding: '4px 0', width: '100px', paddingLeft: '20px' }}>Reg No</td>
                                    <td style={{ padding: '4px 0', width: '15px' }}>:</td>
                                    <td style={{ padding: '4px 0', fontWeight: 'bold', borderBottom: '1px dotted #888' }}>{fee.usn}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '4px 0' }}>Father Name</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}>{studentProfile?.parent || 'K KRISHNA MURTHY'}</td>
                                    <td style={{ padding: '4px 0', paddingLeft: '20px' }}>Course / Class</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}>CS {fee.sem} Year</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '4px 0' }}>AY : {fee.academicYear || '2025-2026'}</td>
                                    <td>//</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}>{fee.sem === '1st' ? 'SEM1' : 'SEM2'} / MANG</td>
                                    <td style={{ padding: '4px 0', paddingLeft: '20px' }}>Remarks</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}></td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '4px 0' }}>Mode of Payment</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}>Cash / Online</td>
                                    <td style={{ padding: '4px 0', paddingLeft: '20px' }}>Ref NO</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}>REC-${fee.id}-${new Date().getFullYear()}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '4px 0' }}>Bank Name</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}></td>
                                    <td style={{ padding: '4px 0', paddingLeft: '20px' }}>Branch</td>
                                    <td>:</td>
                                    <td style={{ padding: '4px 0', borderBottom: '1px dotted #888' }}></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Fees Table */}
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', border: '1.5px solid #000' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc' }}>
                                <th style={{ border: '1.5px solid #000', padding: '10px', textAlign: 'center', fontSize: '16px' }}>Particulars</th>
                                <th style={{ border: '1.5px solid #000', padding: '10px', textAlign: 'center', width: '180px', fontSize: '16px' }}>Amount(Rs)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style={{ height: '140px', verticalAlign: 'top' }}>
                                <td style={{ border: '1px solid #000', padding: '15px', fontSize: '15px' }}>
                                    <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>{fee.sem} Semester Fee</div>
                                    <ul style={{ paddingLeft: '20px', margin: 0 }}>
                                        <li>Tuition Fees</li>
                                        <li>Development Fees</li>
                                        <li>Exam processing charges</li>
                                    </ul>
                                </td>
                                <td style={{ border: '1px solid #000', padding: '15px', textAlign: 'right', fontSize: '16px', fontWeight: 'bold' }}>
                                    {fee.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ border: '1.5px solid #000', padding: '10px', fontWeight: 'bold', fontSize: '16px', textAlign: 'right' }}>Total Rs.</td>
                                <td style={{ border: '1.5px solid #000', padding: '10px', textAlign: 'right', fontWeight: 'bold', fontSize: '18px' }}>
                                    {fee.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    {/* Amount in Words */}
                    <div style={{ marginTop: '20px', fontSize: '15px', fontWeight: 'bold' }}>
                        Rupees <span style={{ textDecoration: 'underline' }}>{amountInWords} only</span> by Cash
                    </div>

                    {/* Stamp Placeholder */}
                    <div style={{ position: 'relative', height: '100px', marginTop: '10px' }}>
                        <div style={{
                            position: 'absolute', right: '100px', top: '10px',
                            width: '100px', height: '100px', border: '2px solid rgba(0,0,150,0.4)', borderRadius: '50%',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            color: 'rgba(0,0,150,0.5)', fontSize: '10px', fontWeight: 'bold', opacity: 0.6,
                            transform: 'rotate(-15deg)'
                        }}>
                            <div>SGP BALLARI</div>
                            <div>CODE NO. 459</div>
                            <div style={{ fontSize: '18px' }}>PAID</div>
                        </div>
                    </div>

                    {/* Disclaimer */}
                    <div style={{ borderTop: '1.5px solid #000', marginTop: '10px', padding: '8px', fontSize: '11px', textAlign: 'center', fontWeight: 'bold', textTransform: 'uppercase' }}>
                        THIS IS A COMPUTER GENERATED PRINTOUT WHICH REQUIRES NO SIGNATURE
                    </div>
                </div>

                {/* Print Control Actions */}
                <style>
                    {`
                        @media print {
                            body * { visibility: hidden; }
                            #receipt-print-area, #receipt-print-area * { visibility: visible; }
                            #receipt-print-area { position: absolute; left: 0; top: 0; width: 100%; border: none !important; }
                        }
                    `}
                </style>

                <div style={{ display: 'flex', gap: '12px', marginTop: '25px', justifyContent: 'flex-end' }}>
                    <button onClick={onClose} style={{
                        padding: '10px 24px', borderRadius: '12px', border: '1px solid #e2e8f0',
                        fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer', background: '#f8fafc',
                        color: '#64748b', transition: 'all 0.2s'
                    }}>Close Preview</button>
                    <button onClick={() => window.print()} style={{
                        padding: '10px 28px', borderRadius: '12px', border: 'none',
                        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                        color: 'white', fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '8px',
                        boxShadow: '0 10px 15px -3px rgba(37,99,235,0.3)'
                    }}>
                        <Printer size={18} /> Print Official Receipt
                    </button>
                </div>
            </div>
        </div>
    );
};

// ─── Print Receipt Helper (Legacy, Redirecting to State) ──────────────────────
// (Legacy function removed as we now use ReceiptModal)

// ─── Default seed data ────────────────────────────────────────────────────────
const DEFAULT_FEES = STUDENTS.map(s => ({
    id: s.id,
    studentName: s.name,
    usn: s.usn,
    dept: 'CSE',
    sem: '2nd',
    amount: 45000,
    dueDate: '2026-06-30',
    status: s.id % 2 === 0 ? 'Pending' : 'Paid'
}));

// ─── Helpers ──────────────────────────────────────────────────────────────────
const currency = (n) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const StatusBadge = ({ status }) => (
    <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.35rem 0.85rem',
        borderRadius: '999px',
        fontSize: '0.78rem',
        fontWeight: '800',
        background: status === 'Paid' ? '#d1fae5' : '#fef3c7',
        color: status === 'Paid' ? '#065f46' : '#92400e',
    }}>
        {status === 'Paid'
            ? <CheckCircle size={13} />
            : <Clock size={13} />}
        {status}
    </span>
);

// ─── Summary Card ─────────────────────────────────────────────────────────────
const SummaryCard = ({ icon: Icon, label, value, bg, iconColor, sub }) => (
    <div style={{
        background: 'white', padding: '1.5rem', borderRadius: '20px',
        border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.25rem'
    }}>
        <div style={{
            width: '52px', height: '52px', background: bg, borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
            <Icon size={24} color={iconColor} />
        </div>
        <div>
            <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#64748b', marginBottom: '0.2rem' }}>{label}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0f172a', lineHeight: 1 }}>{value}</div>
            {sub && <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', marginTop: '0.2rem' }}>{sub}</div>}
        </div>
    </div>
);

// ─── Admin View ───────────────────────────────────────────────────────────────
const AdminFeeView = ({ fees, setFees, readOnly = false }) => {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterDept, setFilterDept] = useState('All');

    const departments = ['All', ...new Set(fees.map(f => f.dept))];

    const toggleStatus = (id) => {
        const updated = fees.map(f =>
            f.id === id ? { ...f, status: f.status === 'Paid' ? 'Pending' : 'Paid' } : f
        );
        setFees(updated);
        localStorage.setItem('cms_fees', JSON.stringify(updated));
    };

    const filtered = useMemo(() => fees.filter(f => {
        const matchSearch = f.studentName.toLowerCase().includes(search.toLowerCase()) ||
            f.usn.toLowerCase().includes(search.toLowerCase());
        const matchStatus = filterStatus === 'All' || f.status === filterStatus;
        const matchDept = filterDept === 'All' || f.dept === filterDept;
        return matchSearch && matchStatus && matchDept;
    }), [fees, search, filterStatus, filterDept]);

    const stats = useMemo(() => {
        const paid = fees.filter(f => f.status === 'Paid');
        const pending = fees.filter(f => f.status === 'Pending');
        const totalCollected = paid.reduce((s, f) => s + f.amount, 0);
        const totalPending = pending.reduce((s, f) => s + f.amount, 0);
        return { paid: paid.length, pending: pending.length, totalCollected, totalPending, total: fees.length };
    }, [fees]);

    return (
        <div style={{ width: '100%' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DollarSign size={26} color="white" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>Fee Management</h1>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', margin: 0 }}>Academic Year 2025–26</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
                <SummaryCard icon={Users} label="Total Students" value={stats.total} bg="#eff6ff" iconColor="#2563eb" />
                <SummaryCard icon={CheckCircle} label="Paid" value={stats.paid} bg="#d1fae5" iconColor="#10b981" sub={`${currency(stats.totalCollected)} collected`} />
                <SummaryCard icon={Clock} label="Pending" value={stats.pending} bg="#fef3c7" iconColor="#f59e0b" sub={`${currency(stats.totalPending)} outstanding`} />
                <SummaryCard icon={TrendingUp} label="Collection Rate" value={`${Math.round((stats.paid / stats.total) * 100)}%`} bg="#f0fdf4" iconColor="#16a34a" />
            </div>

            {/* Filters Row */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                {/* Search */}
                <div style={{ position: 'relative', flex: 1, minWidth: '220px', maxWidth: '360px' }}>
                    <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                        type="text"
                        placeholder="Search by name or USN…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ width: '100%', padding: '0.7rem 1rem 0.7rem 2.6rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', fontSize: '0.875rem', fontWeight: '600', outline: 'none', boxSizing: 'border-box' }}
                    />
                </div>

                {/* Status filter */}
                <div style={{ position: 'relative' }}>
                    <Filter size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                        style={{ appearance: 'none', padding: '0.7rem 2.2rem 0.7rem 2.4rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', fontSize: '0.875rem', fontWeight: '700', color: '#0f172a', outline: 'none', cursor: 'pointer' }}>
                        {['All', 'Paid', 'Pending'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
                </div>

                {/* Dept filter */}
                <div style={{ position: 'relative' }}>
                    <select value={filterDept} onChange={e => setFilterDept(e.target.value)}
                        style={{ appearance: 'none', padding: '0.7rem 2.2rem 0.7rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', fontSize: '0.875rem', fontWeight: '700', color: '#0f172a', outline: 'none', cursor: 'pointer' }}>
                        {departments.map(d => <option key={d}>{d}</option>)}
                    </select>
                    <ChevronDown size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
                </div>

                <div style={{ marginLeft: 'auto', fontSize: '0.82rem', color: '#64748b', fontWeight: '700' }}>
                    Showing {filtered.length} of {fees.length} records
                </div>
            </div>

            {/* Table */}
            <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                            {['Student', 'USN', 'Department', 'Semester', 'Amount', 'Due Date', 'Status', ...(!readOnly ? ['Action'] : [])].map(h => (
                                <th key={h} style={{ padding: '1rem 1.25rem', fontSize: '0.7rem', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={8} style={{ padding: '4rem', textAlign: 'center', color: '#94a3b8' }}>
                                        <AlertCircle size={32} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
                                        <p style={{ fontWeight: '700', fontSize: '0.9rem' }}>No records match your filters.</p>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((f, idx) => (
                                    <motion.tr
                                        key={f.id}
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.03 }}
                                        style={{ borderBottom: '1px solid #f8fafc', cursor: 'default' }}
                                        onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'white'}
                                    >
                                        <td style={{ padding: '1rem 1.25rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1rem' }}>
                                                    {f.studentName.charAt(0)}
                                                </div>
                                                <span style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.9rem' }}>{f.studentName}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.usn}</td>
                                        <td style={{ padding: '1rem 1.25rem', fontWeight: '700', color: '#1e293b', fontSize: '0.85rem' }}>{f.dept}</td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.sem}</td>
                                        <td style={{ padding: '1rem 1.25rem', fontWeight: '900', color: '#0f172a', fontSize: '0.9rem' }}>{currency(f.amount)}</td>
                                        <td style={{ padding: '1rem 1.25rem', color: '#64748b', fontWeight: '700', fontSize: '0.85rem' }}>{f.dueDate}</td>
                                        <td style={{ padding: '1rem 1.25rem' }}><StatusBadge status={f.status} /></td>
                                        {!readOnly && (
                                            <td style={{ padding: '1rem 1.25rem' }}>
                                                <button
                                                    onClick={() => toggleStatus(f.id)}
                                                    style={{
                                                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                                        padding: '0.45rem 1rem', borderRadius: '10px', border: 'none',
                                                        fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer',
                                                        background: f.status === 'Paid' ? '#fef3c7' : '#d1fae5',
                                                        color: f.status === 'Paid' ? '#92400e' : '#065f46',
                                                        transition: 'all 0.2s'
                                                    }}
                                                >
                                                    <RefreshCw size={12} />
                                                    {f.status === 'Paid' ? 'Mark Unpaid' : 'Mark Paid'}
                                                </button>
                                            </td>
                                        )}
                                    </motion.tr>
                                ))
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// ─── Student View ─────────────────────────────────────────────────────────────
const StudentFeeView = ({ user, fees, onViewReceipt }) => {
    const myFees = fees.filter(f =>
        f.studentName.toLowerCase() === (user?.name || '').toLowerCase()
    );

    const totalPaid = myFees.filter(f => f.status === 'Paid').reduce((s, f) => s + f.amount, 0);
    const totalPending = myFees.filter(f => f.status === 'Pending').reduce((s, f) => s + f.amount, 0);

    return (
        <div style={{ maxWidth: '700px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DollarSign size={26} color="white" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>My Fee Summary</h1>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', margin: 0 }}>Academic Year 2025–26</p>
                </div>
            </div>

            {/* Mini summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <SummaryCard icon={CheckCircle} label="Total Paid" value={currency(totalPaid)} bg="#d1fae5" iconColor="#10b981" />
                <SummaryCard icon={Clock} label="Total Pending" value={currency(totalPending)} bg="#fef3c7" iconColor="#f59e0b" />
            </div>

            {myFees.length === 0 ? (
                <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', padding: '4rem', textAlign: 'center', color: '#94a3b8' }}>
                    <AlertCircle size={36} style={{ marginBottom: '1rem', opacity: 0.4 }} />
                    <p style={{ fontWeight: '700' }}>No fee records found for your account.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {myFees.map(f => (
                        <motion.div
                            key={f.id}
                            whileHover={{ y: -2 }}
                            style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                        >
                            <div>
                                <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '1rem' }}>Semester {f.sem} Fees</div>
                                <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '600', marginTop: '0.2rem' }}>Due: {f.dueDate}</div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontWeight: '900', color: '#0f172a', fontSize: '1.2rem' }}>{currency(f.amount)}</div>
                                    <div style={{ marginTop: '0.35rem' }}><StatusBadge status={f.status} /></div>
                                </div>
                                {f.status === 'Paid' && (
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => onViewReceipt(f)}
                                        title="Download Receipt"
                                        style={{
                                            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                            padding: '0.5rem 1rem', borderRadius: '10px', border: 'none',
                                            fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer',
                                            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                                            color: 'white', boxShadow: '0 4px 12px rgba(37,99,235,0.25)',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <Printer size={13} />
                                        Receipt
                                    </motion.button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ─── Root ─────────────────────────────────────────────────────────────────────
const FeeManager = ({ user, role }) => {
    const [fees, setFees] = useState(() => {
        const saved = localStorage.getItem('cms_fees');
        return saved ? JSON.parse(saved) : DEFAULT_FEES;
    });

    const [selectedFee, setSelectedFee] = useState(null);
    const [isReceiptOpen, setIsReceiptOpen] = useState(false);

    const handleViewReceipt = (fee) => {
        setSelectedFee(fee);
        setIsReceiptOpen(true);
    };

    if (role === 'student') {
        return (
            <>
                <StudentFeeView user={user} fees={fees} onViewReceipt={handleViewReceipt} />
                <ReceiptModal
                    isOpen={isReceiptOpen}
                    onClose={() => setIsReceiptOpen(false)}
                    fee={selectedFee}
                />
            </>
        );
    }

    if (role === 'hod') {
        return <AdminFeeView fees={fees} setFees={setFees} readOnly={true} />;
    }

    return <AdminFeeView fees={fees} setFees={setFees} />;
};

export default FeeManager;
