import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, GraduationCap, ArrowRight, BookOpen, Calendar, MapPin, Phone, Mail, Megaphone } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();
    const [notices, setNotices] = React.useState([]);
    const [activeButton, setActiveButton] = React.useState(null);

    React.useEffect(() => {
        const savedNotices = JSON.parse(localStorage.getItem('college_notices') || '[]');
        if (savedNotices.length > 0) {
            setNotices(savedNotices.slice(0, 5)); // Show latest 5 notices
        }
    }, []);

    return (
        <div className="min-h-screen relative font-['Outfit'] overflow-hidden flex flex-col">
            {/* Full-Screen Background with Overlay (Persistent) */}
            <div
                className="absolute inset-0 z-0 bg-[#0A1F44]"
                style={{
                    backgroundImage: 'url("/assets/campus.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    filter: 'blur(8px)',
                    transform: 'scale(1.05)'
                }}
            />
            {/* Dark/Green Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#1A4D2E]/90 via-[#1A4D2E]/40 to-[#0A1F44]/90" />

            {/* Top Info Bar (Full Width) */}
            <div className="relative z-[1001] w-full bg-[#1A4D2E] text-white py-2 px-8 flex justify-between items-center text-[13px] font-medium tracking-wide border-b border-white/5">
                <div className="flex items-center gap-2">
                    <Phone size={14} />
                    <span>+91 (08392) 242159</span>
                </div>
                <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>Sanjay Gandhi Nagar, Ballari, Karnataka 583102</span>
                </div>
            </div>

            <div className="flex-1 flex relative z-20">
                {/* Left-Aligned Vertical Navigation Menu (Professional Dark Blue) */}
                <aside className="w-96 flex flex-col py-12 px-10 z-30 border-r border-white/10">
                    <div className="flex items-center justify-start gap-5 mb-16 group cursor-pointer">
                        <div className="w-16 h-16 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white shadow-2xl border-2 border-white/20 transform transition-transform group-hover:-rotate-12">
                            <GraduationCap size={36} />
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-4xl font-black leading-none uppercase tracking-tighter text-white drop-shadow-2xl transition-all group-hover:text-[#D4A017]">SGP</span>
                            <span className="text-[14px] text-blue-300 font-black uppercase tracking-[0.4em] drop-shadow-lg">Ballari</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        {[
                            { name: 'ABOUT US', action: null },
                            { name: 'ADMISSIONS', action: () => navigate('/admissions') },
                            { name: 'ACADEMICS', action: null },
                            { name: 'CAMPUS LIFE', action: null },
                            { name: 'NEWS', action: null },
                            { name: 'CONTACT US', action: null },
                            { name: 'LOGIN PORTAL', action: () => navigate('/login') }
                        ].map((btn, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setActiveButton(idx);
                                    if (btn.action) {
                                        // Optional: delay navigation slightly to let animation play
                                        setTimeout(() => btn.action(), 200);
                                    }
                                }}
                                style={{
                                    backgroundColor: activeButton === idx ? '#D4A017' : (btn.name === 'LOGIN PORTAL' ? '#1A4D2E' : '#1E3A8A'),
                                    color: activeButton === idx ? '#0A1F44' : 'white',
                                    transform: activeButton === idx ? 'scale(0.95)' : 'scale(1)'
                                }}
                                className={`w-full hover:bg-opacity-90 py-4 px-8 rounded-xl font-bold text-sm tracking-[0.2em] shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-300 hover:translate-x-2 hover:scale-[1.05] text-center flex items-center justify-center gap-3 border ${activeButton === idx ? 'border-[#D4A017] shadow-[0_0_20px_rgba(212,160,23,0.6)]' : 'border-white/10 hover:shadow-[0_8px_25px_rgba(30,58,138,0.5)]'}`}
                            >
                                {btn.name === 'LOGIN PORTAL' ? <LogIn size={16} /> : null}
                                {btn.name}
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Centered Hero Content */}
                <main className="flex-1 flex flex-col justify-center items-center text-center px-12 pb-20 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="max-w-6xl"
                    >
                        <h1 className="landing-title text-[60px] lg:text-[100px] leading-[1.1] mb-8 tracking-[0.02em]">
                            SANJAY GANDHI POLYTECHNIC <br />
                            <span className="landing-title-highlight">BALLARI</span>
                        </h1>

                        <div className="w-48 h-2.5 bg-[#D4A017] mx-auto mb-10 rounded-full shadow-[0_0_25px_rgba(212,160,23,0.6)]" />

                        <p className="landing-subtitle text-3xl md:text-5xl leading-relaxed opacity-100 tracking-tight uppercase">
                            Pioneering Technical Excellence Since 1992
                        </p>
                    </motion.div>
                </main>

                {/* Right-Aligned Side Logo */}
                <aside className="w-96 hidden lg:flex flex-col justify-center items-center py-12 px-8 z-30">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                        className="w-full"
                    >
                        <img
                            src="https://www.sgp.edu.in/images/28newcom.png"
                            alt="28th Anniversary Logo"
                            className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-500"
                        />
                    </motion.div>
                </aside>

            </div>

            {/* Scrolling Marquee - Dynamic Notices */}
            <div className="fixed bottom-0 left-0 right-0 z-[1000] bg-[#1A4D2E] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/10 flex items-center">
                <div className="bg-[#D4A017] px-6 py-4 z-10 hidden md:flex items-center gap-3 shadow-[10px_0_20px_rgba(0,0,0,0.3)]">
                    <Megaphone size={20} className="text-[#0A1F44] animate-pulse" />
                    <span className="font-black text-[#0A1F44] tracking-tighter text-sm lg:text-base whitespace-nowrap">LATEST NOTICES</span>
                </div>

                <div className="overflow-hidden py-4 whitespace-nowrap flex-1 flex items-center relative mask-image-gradient">
                    <div className="animate-marquee flex flex-nowrap items-center w-max">
                        {notices.length > 0 ? (
                            [...Array(10)].map((_, i) => (
                                <div key={i} className="flex items-center shrink-0">
                                    {notices.map((notice, idx) => (
                                        <div key={`notice-${i}-${idx}`} className="flex items-center mx-12 shrink-0">
                                            <span className="text-sm lg:text-xl font-bold text-white uppercase tracking-wider flex items-center gap-6">
                                                <span className="text-blue-300 font-black">[{notice.date}]</span>
                                                <span>{notice.title}: {notice.content.length > 50 ? notice.content.substring(0, 50) + "..." : notice.content}</span>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#D4A017] shadow-[0_0_10px_rgba(212,160,23,0.5)]" />
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ))
                        ) : (
                            [...Array(10)].map((_, i) => (
                                <div key={`empty-${i}`} className="flex items-center pr-16 whitespace-nowrap">
                                    <span className="text-xl md:text-2xl font-black text-white uppercase tracking-[0.2em] flex items-center gap-8">
                                        <span>SANJAY GANDHI POLYTECHNIC, BALLARI</span>
                                        <div className="w-4 h-4 rounded-full bg-[#D4A017] shadow-[0_0_15px_rgba(212,160,23,0.6)]" />
                                        <span>EMPOWERING TECHNICAL SKILLS SINCE 1992</span>
                                        <div className="w-4 h-4 rounded-full bg-[#D4A017] shadow-[0_0_15px_rgba(212,160,23,0.6)]" />
                                        <span>ADMISSIONS OPEN FOR 2026-27</span>
                                        <div className="w-4 h-4 rounded-full bg-[#D4A017] shadow-[0_0_15px_rgba(212,160,23,0.6)]" />
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
