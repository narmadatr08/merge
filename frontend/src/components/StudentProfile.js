import React from 'react';
import { motion } from 'framer-motion';
import {
    User, Mail, Phone, MapPin, Calendar,
    BookOpen, GraduationCap, Award, BarChart3,
    ShieldCheck, Sparkles, Fingerprint, Briefcase, CheckCircle
} from 'lucide-react';
import { calculateLiveAttendance, calculateLiveIA } from '../utils/academicUtils';

const StudentProfile = ({ user, studentData }) => {
    // Master registry for demo lookup
    const studentsMaster = [
        { id: 1, name: 'Narmada', reg: '1CR21CS001', dept: 'Computer Science & Engineering', sem: '6th Semester', email: 'narmada@sgp.edu', phone: '+91 98765 43210', status: 'Active', batch: '2023-2026', dob: '15 June 2005', address: '123 Academic Lane, Bellari', joinDate: '12 Aug 2023', parent: 'Shiva Kumar (Father)', parentPhone: '+91 98450 12345', sslc: '92.5%' },
        { id: 2, name: 'Rekha', reg: '1CR21CS002', dept: 'Computer Science & Engineering', sem: '6th Semester', email: 'rekha@sgp.edu', phone: '+91 98765 00001', status: 'Active', batch: '2023-2026', dob: '10 May 2006', address: '456 Polytechnic Rd, Bellari', joinDate: '15 Aug 2023', parent: 'Ramesh Rao (Father)', parentPhone: '+91 98450 00001', sslc: '88.0%' },
        { id: 3, name: 'Sai Shankar', reg: '1CR21CS003', dept: 'Computer Science & Engineering', sem: '6th Semester', email: 'sai.shankar@sgp.edu', phone: '+91 98765 00002', status: 'Active', batch: '2023-2026', dob: '22 Feb 2007', address: '789 CS Blvd, Bellari', joinDate: '20 Aug 2023', parent: 'Srinivas (Father)', parentPhone: '+91 98450 00002', sslc: '85.4%' },
        { id: 4, name: 'Alice Smith', reg: '1CR21CS004', dept: 'Computer Science & Engineering', sem: '6th Semester', email: 'alice.smith@sgp.edu', phone: '+91 98765 00003', status: 'Active', batch: '2023-2026', dob: '05 Nov 2005', address: '321 Civil St, Bellari', joinDate: '10 Aug 2023', parent: 'William Smith (Father)', parentPhone: '+91 98450 00003', sslc: '94.2%' },
        { id: 5, name: 'Sarah Miller', reg: '1CR21CS005', dept: 'Computer Science & Engineering', sem: '6th Semester', email: 'sarah.miller@sgp.edu', phone: '+91 98765 00004', status: 'Active', batch: '2023-2026', dob: '14 Jan 2004', address: '654 Electric Ave, Bellari', joinDate: '08 Aug 2023', parent: 'Robert Miller (Father)', parentPhone: '+91 98450 00004', sslc: '82.8%' },
        { id: 6, name: 'John Doe', reg: '1CR21CS006', dept: 'Mechanical Engineering', sem: '4th Semester', email: 'john.doe@sgp.edu', phone: '+91 98765 00005', status: 'Active', batch: '2024-2027', dob: '30 Sep 2006', address: '987 Mine Rd, Bellari', joinDate: '14 Aug 2024', parent: 'Mark Doe (Father)', parentPhone: '+91 98450 00005', sslc: '80.5%' },
        { id: 7, name: 'David Jones', reg: '1CR21CS007', dept: 'Mechanical Engineering', sem: '4th Semester', email: 'david.jones@sgp.edu', phone: '+91 98765 00006', status: 'Active', batch: '2024-2027', dob: '12 Dec 2005', address: '159 Data Ln, Bellari', joinDate: '11 Aug 2024', parent: 'Kevin Jones (Father)', parentPhone: '+91 98450 00006', sslc: '89.2%' },
        { id: 8, name: 'Bob Wilson', reg: '1CR21CS008', dept: 'Civil Engineering', sem: '6th Semester', email: 'bob.wilson@sgp.edu', phone: '+91 98765 00007', status: 'On Leave', batch: '2023-2026', dob: '15 Mar 2007', address: '101 Lotus Gate, Bellari', joinDate: '22 Aug 2023', parent: 'James Wilson (Father)', parentPhone: '+91 98450 00007', sslc: '75.0%' },
        { id: 9, name: 'Emma Davis', reg: '1CR21CS009', dept: 'Electrical & Electronics Engineering', sem: '2nd Semester', email: 'emma.davis@sgp.edu', phone: '+91 98765 0101', status: 'Active', batch: '2025-2028', dob: '20 Jul 2007', address: '202 River View, Bellari', joinDate: '22 Aug 2025', parent: 'Peter Davis (Father)', parentPhone: '+91 98450 00008', sslc: '86.5%' },
        { id: 10, name: 'Michael Chen', reg: '1CR21CS010', dept: 'Metallurgy Engineering', sem: '4th Semester', email: 'michael.chen@sgp.edu', phone: '+91 98765 1010', status: 'Active', batch: '2024-2027', dob: '08 Aug 2004', address: '753 Torque St, Bellari', joinDate: '07 Aug 2024', parent: 'Li Chen (Father)', parentPhone: '+91 98450 00009', sslc: '83.9%' }
    ];

    const rawProfile = studentData || studentsMaster.find(s => s.name === user?.name || s.reg === user?.id) || studentsMaster[0];

    const profile = {
        ...rawProfile,
        ia: calculateLiveIA(rawProfile.id),
        attendance: calculateLiveAttendance(rawProfile.reg || rawProfile.usn)
    };

    const applications = JSON.parse(localStorage.getItem('cms_applications') || '[]');
    const placement = applications.find(a => (a.studentId === profile.id || a.studentName === profile.name) && a.status === 'Selected');

    return (
        <div style={{ width: '100%', fontFamily: "'Outfit', sans-serif" }}>
            {/* Elite Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    backgroundColor: 'white',
                    borderRadius: '40px',
                    padding: '3rem',
                    marginBottom: '2.5rem',
                    border: '1px solid rgba(0,0,0,0.03)',
                    boxShadow: '0 20px 40px -20px rgba(0,0,0,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '3rem',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-10%',
                    width: '600px',
                    height: '200%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.03) 0%, transparent 70%)',
                    zIndex: 0
                }}></div>

                <div style={{
                    width: '160px',
                    height: '160px',
                    borderRadius: '48px',
                    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '4.5rem',
                    fontWeight: '900',
                    boxShadow: '0 12px 30px rgba(37, 99, 235, 0.2)',
                    zIndex: 1,
                    border: '6px solid white'
                }}>
                    {profile.name.charAt(0)}
                </div>

                <div style={{ flex: 1, zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '0.75rem' }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '-0.04em', color: '#0f172a', lineHeight: '1' }}>
                            {profile.name}
                        </h2>
                        <div style={{
                            padding: '0.6rem 1.25rem',
                            backgroundColor: '#ecfdf5',
                            color: '#10b981',
                            borderRadius: '16px',
                            fontSize: '0.75rem',
                            fontWeight: '900',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                            {profile.status}
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', color: '#64748b', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '700' }}>
                            <GraduationCap size={20} color="#3b82f6" />
                            <span>{profile.dept}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '700' }}>
                            <BookOpen size={20} color="#3b82f6" />
                            <span>{profile.sem} Cycle</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '800', color: '#0f172a' }}>
                            <Fingerprint size={20} color="#3b82f6" />
                            <span style={{ fontSize: '0.9rem' }}>{profile.id || profile.reg}</span>
                        </div>
                    </div>
                </div>

                {/* Identity Asset button removed */}
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2.5rem', width: '100%' }}>
                {/* Personal Intelligence */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '32px',
                        padding: '2.5rem',
                        height: '100%',
                        border: '1px solid rgba(0,0,0,0.03)',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)'
                    }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#0f172a', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                            <User size={22} color="#3b82f6" />
                            Profile Intelligence
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <InfoItem icon={Mail} label="Professional Email" value={profile.email} />
                            <InfoItem icon={Phone} label="Contact Terminal" value={profile.phone} />
                            <InfoItem icon={User} label="Parent/Guardian" value={profile.parent} />
                            <InfoItem icon={Phone} label="Emergency Line" value={profile.parentPhone} />
                            <InfoItem icon={Calendar} label="Date of Birth" value={profile.dob} />
                            <InfoItem icon={MapPin} label="Address Vector" value={profile.address} />
                            <InfoItem icon={ShieldCheck} label="Academic Origin" value={`SSLC: ${profile.sslc}`} />
                        </div>
                    </div>
                </motion.div>

                {/* Academic Flux */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '1.5rem'
                        }}
                    >
                        <StatCard icon={Sparkles} label="IA Metrics" value={profile.ia} color="#ea580c" bg="rgba(234, 88, 12, 0.05)" />
                        <StatCard icon={BarChart3} label="System Presence" value={profile.attendance} color="#10b981" bg="rgba(16, 185, 129, 0.05)" />
                        <StatCard icon={Award} label="Asset Value" value="124 CR" color="#3b82f6" bg="rgba(59, 130, 246, 0.05)" />
                    </motion.div>

                    {placement && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                background: 'linear-gradient(135deg, #059669, #10b981)',
                                padding: '2.5rem',
                                borderRadius: '32px',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '2rem',
                                boxShadow: '0 20px 25px -5px rgba(5, 150, 105, 0.2)'
                            }}
                        >
                            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1.25rem', borderRadius: '20px', backdropFilter: 'blur(10px)' }}>
                                <Briefcase size={32} />
                            </div>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <CheckCircle size={18} />
                                    <span style={{ fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Placement Accomplished</span>
                                </div>
                                <h3 style={{ fontSize: '1.75rem', fontWeight: '900', marginBottom: '0.25rem' }}>Selected by {placement.companyName}</h3>
                                <p style={{ opacity: 0.9, fontWeight: '600' }}>Position: Software Development Engineer</p>
                            </div>
                        </motion.div>
                    )}

                    {/* Registry Parameters removed as requested */}
                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon: Icon, label, value }) => (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}>
        <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            backgroundColor: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#3b82f6',
            flexShrink: 0,
            border: '1px solid #f1f5f9'
        }}>
            <Icon size={20} />
        </div>
        <div>
            <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>{label}</p>
            <p style={{ fontWeight: '700', color: '#0f172a', lineHeight: '1.4', fontSize: '1rem' }}>{value}</p>
        </div>
    </div>
);

const StatCard = ({ icon: Icon, label, value, color, bg }) => (
    <div style={{
        backgroundColor: 'white',
        padding: '2rem 1.5rem',
        borderRadius: '28px',
        textAlign: 'center',
        border: '1px solid rgba(0,0,0,0.03)',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)'
    }}>
        <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '18px',
            backgroundColor: bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: color,
            margin: '0 auto 1.25rem',
            border: `1px solid ${color}20`
        }}>
            <Icon size={26} />
        </div>
        <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>{label}</p>
        <p style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a' }}>{value}</p>
    </div>
);

export default StudentProfile;

