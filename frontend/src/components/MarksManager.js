import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Save, CheckCircle, Calculator, Users, Search, UserPlus, Sigma, TrendingUp } from 'lucide-react';

const MarksManager = ({ user, role }) => {
    // Subjects as shown in the provided image
    const subjects = [
        "Engineering Mathematics-II",
        "Essential English Communication",
        "Computer Aided Engineering Graphics",
        "Thinking Programming with Python",
        "Indian Constitution",
        "Data Structures with Python",
        "Operating System and Administration",
        "OOP and Design with Java",
        "Software Engineering"
    ];

    const cies = ['CIE-1', 'CIE-2', 'CIE-3', 'CIE-4'];
    const [selectedCIE, setSelectedCIE] = useState('CIE-1');
    const [selectedYear, setSelectedYear] = useState('Year-3');
    const [selectedSemester, setSelectedSemester] = useState('Semester-6');
    const [selectedSection, setSelectedSection] = useState('Section-A');

    const years = ['Year-1', 'Year-2', 'Year-3'];
    const yearToSems = {
        'Year-1': ['Semester-1', 'Semester-2'],
        'Year-2': ['Semester-3', 'Semester-4'],
        'Year-3': ['Semester-5', 'Semester-6']
    };
    const sections = ['Section-A', 'Section-B', 'Section-C', 'Section-D'];

    const isCumulative = selectedCIE === 'Cumulative';

    // State for students list
    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('college_students');
        if (saved) return JSON.parse(saved);
        return [
            { id: 1, name: "Narmada" },
            { id: 2, name: "Rekha" },
            { id: 3, name: "Sai Shankar" },
            { id: 4, name: "Alice Smith" },
            { id: 5, name: "Sarah Miller" },
            { id: 6, name: "John Doe" },
            { id: 7, name: "David Jones" },
            { id: 8, name: "Bob Wilson" },
            { id: 9, name: "Emma Davis" },
            { id: 10, name: "Michael Chen" },
        ];
    });

    const [newStudentName, setNewStudentName] = useState('');

    // State for marks: { [studentId]: { [subjectName]: mark } }
    const [marks, setMarks] = useState(() => {
        const saved = localStorage.getItem('college_batch_marks');
        let existingData = saved ? JSON.parse(saved) : {};

        // Migration: Ensure complex keys (sem-sec-cie)
        // If data is old, it won't have the new nested structure
        return existingData;
    });

    // Helper to get marks for current context
    const getContextMarks = (cie = selectedCIE, sem = selectedSemester, sec = selectedSection) => {
        const key = `${sem}-${sec}-${cie}`;
        return marks[key] || {};
    };

    const updateContextMark = (studentId, subject, value) => {
        const key = `${selectedSemester}-${selectedSection}-${selectedCIE}`;
        setMarks(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [studentId]: {
                    ...(prev[key]?.[studentId] || {}),
                    [subject]: value
                }
            }
        }));
    };

    const [showSuccess, setShowSuccess] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStudents = useMemo(() => {
        return students.filter(s =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, students]);

    const handleAddStudent = (e) => {
        e.preventDefault();
        if (!newStudentName.trim()) return;

        const newId = Date.now();
        const newStudent = { id: newId, name: newStudentName.trim() };

        const updatedStudents = [...students, newStudent];
        setStudents(updatedStudents);
        localStorage.setItem('college_students', JSON.stringify(updatedStudents));

        // Initialize marks for the new student across all combinations
        const newMarksEntry = {};
        subjects.forEach(sub => newMarksEntry[sub] = '');

        setMarks(prev => {
            const updated = { ...prev };
            years.forEach(year => {
                yearToSems[year].forEach(sem => {
                    sections.forEach(sec => {
                        cies.forEach(cie => {
                            const key = `${sem}-${sec}-${cie}`;
                            updated[key] = {
                                ...(updated[key] || {}),
                                [newId]: { ...newMarksEntry }
                            };
                        });
                    });
                });
            });
            return updated;
        });

        setNewStudentName('');
    };

    const handleMarkChange = (studentId, subject, value) => {
        // Allow numbers or empty string
        if (value !== '' && (isNaN(value) || value < 0 || value > 100)) return;
        updateContextMark(studentId, subject, value);
    };
    const calculateTotalPercentage = (studentId) => {
        if (isCumulative) {
            let totalMarks = 0;
            let totalPossible = subjects.length * 100 * 4;

            cies.forEach(cie => {
                const contextKey = `${selectedSemester}-${selectedSection}-${cie}`;
                const cieMarks = marks[contextKey]?.[studentId];
                if (cieMarks) {
                    subjects.forEach(sub => {
                        const val = parseFloat(cieMarks[sub]);
                        if (!isNaN(val)) totalMarks += val;
                    });
                }
            });

            return ((totalMarks / totalPossible) * 100).toFixed(2) + "%";
        }

        const contextKey = `${selectedSemester}-${selectedSection}-${selectedCIE}`;
        const studentMarks = marks[contextKey]?.[studentId];
        if (!studentMarks) return "0.00%";

        let total = 0;
        let count = 0;
        subjects.forEach(sub => {
            const val = parseFloat(studentMarks[sub]);
            if (!isNaN(val)) {
                total += val;
                count++;
            }
        });

        if (count === 0) return "0.00%";
        return ((total / (subjects.length * 100)) * 100).toFixed(2) + "%";
    };

    const getSubjectCumulative = (studentId, subject) => {
        let sum = 0;
        cies.forEach(cie => {
            const contextKey = `${selectedSemester}-${selectedSection}-${cie}`;
            const val = parseFloat(marks[contextKey]?.[studentId]?.[subject]);
            if (!isNaN(val)) sum += val;
        });
        return sum;
    };

    const handleSave = () => {
        localStorage.setItem('college_batch_marks', JSON.stringify(marks));
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    if (role === 'student') {
        // Students see their own row as a card
        const studentRow = students.find(s => s.name.toLowerCase().includes(user?.name?.toLowerCase())) || students[0];

        return (
            <div className="card" style={{ padding: '2rem', textAlign: 'left', alignItems: 'flex-start' }}>
                <header style={{ marginBottom: '2rem', width: '100%' }}>
                    <h2 className="gradient-text" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>My Academic Performance</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Viewing detailed internal assessment marks across all subjects.</p>
                </header>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <select
                        value={selectedYear}
                        onChange={(e) => {
                            setSelectedYear(e.target.value);
                            setSelectedSemester(yearToSems[e.target.value][0]);
                        }}
                        style={{ padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid #f1f5f9', background: 'white', fontWeight: '700', color: 'var(--primary)', outline: 'none' }}
                    >
                        {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <select
                        value={selectedSemester}
                        onChange={(e) => setSelectedSemester(e.target.value)}
                        style={{ padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid #f1f5f9', background: 'white', fontWeight: '700', color: 'var(--primary)', outline: 'none' }}
                    >
                        {yearToSems[selectedYear].map(sem => <option key={sem} value={sem}>{sem}</option>)}
                    </select>
                    <select
                        value={selectedSection}
                        onChange={(e) => setSelectedSection(e.target.value)}
                        style={{ padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid #f1f5f9', background: 'white', fontWeight: '700', color: 'var(--primary)', outline: 'none' }}
                    >
                        {sections.map(sec => <option key={sec} value={sec}>{sec}</option>)}
                    </select>
                </div>

                <div className="flex" style={{ gap: '0.5rem', marginBottom: '2rem', padding: '0.4rem', backgroundColor: '#f8fafc', borderRadius: '16px', width: 'fit-content', border: '1px solid #f1f5f9' }}>
                    {[...cies, 'Cumulative'].map(cie => (
                        <button
                            key={cie}
                            onClick={() => setSelectedCIE(cie)}
                            style={{
                                padding: '0.6rem 1.5rem',
                                borderRadius: '12px',
                                border: 'none',
                                backgroundColor: selectedCIE === cie ? 'white' : 'transparent',
                                color: selectedCIE === cie ? 'var(--primary)' : '#64748b',
                                fontWeight: '800',
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                                boxShadow: selectedCIE === cie ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            {cie === 'Cumulative' && <Sigma size={14} />}
                            {cie}
                        </button>
                    ))}
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', width: '100%', gap: '1.5rem' }}>
                    {subjects.map(sub => (
                        <div key={sub} className="card" style={{ padding: '1.25rem', textAlign: 'left', alignItems: 'flex-start', border: '1px solid #f0f0f0' }}>
                            <p style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{sub}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>
                                    {isCumulative ? getSubjectCumulative(studentRow.id, sub) : (marks[`${selectedSemester}-${selectedSection}-${selectedCIE}`]?.[studentRow.id]?.[sub] || 'N/A')}
                                </span>
                                <span style={{ fontSize: '0.875rem', color: '#999' }}>/ {isCumulative ? '400' : '100'}</span>
                            </div>
                        </div>
                    ))}
                    <div className="card" style={{ padding: '1.25rem', textAlign: 'left', alignItems: 'flex-start', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', border: 'none' }}>
                        <p style={{ fontSize: '0.75rem', fontWeight: '800', opacity: 0.8, textTransform: 'uppercase', marginBottom: '0.5rem' }}>OVERALL TOTAL %</p>
                        <span style={{ fontSize: '2rem', fontWeight: '900' }}>{calculateTotalPercentage(studentRow.id)}</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ width: '100%' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                    backgroundColor: 'white',
                    borderRadius: '24px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
                    padding: '2.5rem',
                    border: '1px solid var(--border)',
                    overflow: 'hidden'
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '2rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.5rem' }} className="gradient-text">Batch Marks Management</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Enter and calculate internal marks for the entire class.</p>

                        {/* Add Student Form */}
                        <form onSubmit={handleAddStudent} style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', alignItems: 'center' }}>
                            <div style={{ position: 'relative' }}>
                                <UserPlus size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    placeholder="Enter new student name..."
                                    value={newStudentName}
                                    onChange={(e) => setNewStudentName(e.target.value)}
                                    style={{
                                        padding: '0.6rem 1rem 0.6rem 2.5rem',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        backgroundColor: 'white',
                                        fontSize: '0.9rem',
                                        width: '260px',
                                        outline: 'none',
                                        transition: 'all 0.2s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn-primary"
                                style={{
                                    padding: '0.6rem 1.25rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.9rem',
                                    backgroundColor: 'var(--success)',
                                    backgroundImage: 'none'
                                }}
                            >
                                <UserPlus size={18} />
                                Add Student
                            </button>
                        </form>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="text"
                                placeholder="Search existing student..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    padding: '0.6rem 1rem 0.6rem 2.5rem',
                                    borderRadius: '12px',
                                    border: '1px solid var(--border)',
                                    backgroundColor: '#f8fafc',
                                    fontSize: '0.9rem',
                                    width: '240px',
                                    outline: 'none',
                                    transition: 'all 0.2s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                            />
                        </div>
                        <button onClick={handleSave} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2rem' }}>
                            <Save size={18} /> Save Marks
                        </button>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {/* Year Selector */}
                    <div style={{ display: 'flex', gap: '0.4rem', padding: '0.3rem', backgroundColor: '#f1f5f9', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                        {years.map(year => (
                            <button
                                key={year}
                                onClick={() => {
                                    setSelectedYear(year);
                                    setSelectedSemester(yearToSems[year][0]);
                                }}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '10px',
                                    border: 'none',
                                    backgroundColor: selectedYear === year ? 'white' : 'transparent',
                                    color: selectedYear === year ? 'var(--primary)' : '#64748b',
                                    fontWeight: '800',
                                    fontSize: '0.75rem',
                                    cursor: 'pointer',
                                    boxShadow: selectedYear === year ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {year}
                            </button>
                        ))}
                    </div>

                    {/* Semester Selector (Dependent on Year) */}
                    <div style={{ display: 'flex', gap: '0.4rem', padding: '0.3rem', backgroundColor: '#f1f5f9', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                        {yearToSems[selectedYear].map(sem => (
                            <button
                                key={sem}
                                onClick={() => setSelectedSemester(sem)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '10px',
                                    border: 'none',
                                    backgroundColor: selectedSemester === sem ? 'white' : 'transparent',
                                    color: selectedSemester === sem ? 'var(--primary)' : '#64748b',
                                    fontWeight: '800',
                                    fontSize: '0.75rem',
                                    cursor: 'pointer',
                                    boxShadow: selectedSemester === sem ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {sem.replace('Semester-', 'SEM ')}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '0.4rem', padding: '0.3rem', backgroundColor: '#f1f5f9', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                        {sections.map(sec => (
                            <button
                                key={sec}
                                onClick={() => setSelectedSection(sec)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '10px',
                                    border: 'none',
                                    backgroundColor: selectedSection === sec ? 'white' : 'transparent',
                                    color: selectedSection === sec ? 'var(--primary)' : '#64748b',
                                    fontWeight: '800',
                                    fontSize: '0.75rem',
                                    cursor: 'pointer',
                                    boxShadow: selectedSection === sec ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {sec.replace('Section-', 'SEC ')}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem', padding: '0.4rem', backgroundColor: '#f1f5f9', borderRadius: '18px', width: 'fit-content', border: '1px solid #e2e8f0' }}>
                    {[...cies, 'Cumulative'].map(cie => (
                        <button
                            key={cie}
                            onClick={() => setSelectedCIE(cie)}
                            style={{
                                padding: '0.75rem 2rem',
                                borderRadius: '14px',
                                border: 'none',
                                backgroundColor: selectedCIE === cie ? 'white' : 'transparent',
                                color: selectedCIE === cie ? 'var(--primary)' : '#64748b',
                                fontWeight: '900',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                boxShadow: selectedCIE === cie ? '0 4px 12px rgba(0,0,0,0.08)' : 'none',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                letterSpacing: '0.025em',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.6rem'
                            }}
                        >
                            {cie === 'Cumulative' && <Sigma size={18} className={selectedCIE === cie ? 'animate-pulse' : ''} />}
                            {cie}
                        </button>
                    ))}
                </div>

                <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid #eee' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc' }}>
                                <th style={{ padding: '1.25rem', borderBottom: '2px solid #eee', color: '#444', fontWeight: '700', minWidth: '150px' }}>Student Name</th>
                                {subjects.map(sub => (
                                    <th key={sub} style={{ padding: '1.25rem', borderBottom: '2px solid #eee', color: '#444', fontWeight: '700', fontSize: '0.8rem', minWidth: '120px', lineHeight: '1.2', textAlign: 'center' }}>
                                        {sub}
                                        {isCumulative && <div style={{ fontSize: '0.6rem', color: 'var(--primary)', marginTop: '4px' }}>Σ CIE 1-4</div>}
                                    </th>
                                ))}
                                <th style={{ padding: '1.25rem', borderBottom: '2px solid #eee', color: 'var(--primary)', fontWeight: '800', textAlign: 'center' }}>
                                    {isCumulative ? 'Total Aggregate' : 'Total %'}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map(student => (
                                <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s', backgroundColor: isCumulative ? '#ffffff' : 'inherit' }}>
                                    <td style={{ padding: '1rem 1.25rem', fontWeight: '600', color: '#333' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                                                {isCumulative ? <TrendingUp size={16} /> : <Users size={16} />}
                                            </div>
                                            {student.name}
                                        </div>
                                    </td>
                                    {subjects.map(sub => (
                                        <td key={sub} style={{ padding: '0.75rem 1.25rem', textAlign: 'center' }}>
                                            {isCumulative ? (
                                                <div style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1rem' }}>
                                                    {getSubjectCumulative(student.id, sub)}
                                                </div>
                                            ) : (
                                                <input
                                                    type="text"
                                                    value={marks[`${selectedSemester}-${selectedSection}-${selectedCIE}`]?.[student.id]?.[sub] || ''}
                                                    onChange={(e) => handleMarkChange(student.id, sub, e.target.value)}
                                                    placeholder="-"
                                                    style={{
                                                        width: '60px',
                                                        padding: '0.5rem',
                                                        textAlign: 'center',
                                                        border: '1px solid #e2e8f0',
                                                        borderRadius: '8px',
                                                        outline: 'none',
                                                        fontSize: '0.9rem',
                                                        transition: 'all 0.2s'
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = 'var(--primary)';
                                                        e.target.style.boxShadow = '0 0 0 3px var(--primary-light)';
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = '#e2e8f0';
                                                        e.target.style.boxShadow = 'none';
                                                    }}
                                                />
                                            )}
                                        </td>
                                    ))}
                                    <td style={{ padding: '1rem 1.25rem', textAlign: 'center' }}>
                                        <div style={{
                                            padding: '0.5rem 0.75rem',
                                            borderRadius: '8px',
                                            backgroundColor: isCumulative ? 'var(--primary-light)' : 'var(--success-light)',
                                            color: isCumulative ? 'var(--primary)' : 'var(--success)',
                                            fontWeight: '800',
                                            fontSize: '0.9rem',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.4rem'
                                        }}>
                                            {isCumulative ? <Sigma size={14} /> : <Calculator size={14} />}
                                            {calculateTotalPercentage(student.id)}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            marginTop: '2rem',
                            backgroundColor: 'var(--success-light)',
                            color: 'var(--success)',
                            padding: '1rem',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            fontWeight: '700'
                        }}
                    >
                        <CheckCircle size={20} /> Marks updated and calculated successfully
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default MarksManager;
