
import React, { useState, useEffect } from 'react';
import { SparklesIcon } from '../icons/SparklesIcon';
import { MenuIcon } from '../icons/MenuIcon';
import { XIcon } from '../icons/XIcon';

export const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Features', href: '#features' },
        { name: 'How it Works', href: '#how-it-works' },
        { name: 'Benefits', href: '#benefits' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'FAQ', href: '#faq' },
    ];

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled 
                    ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60 py-3 shadow-lg shadow-black/20' 
                    : 'bg-transparent py-5'
            }`}
        >
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo Area */}
                    <a href="#" onClick={(e) => scrollToSection(e, '#home')} className="flex items-center space-x-3 group z-50 relative">
                        <div className="relative">
                            <SparklesIcon className="w-8 h-8 text-cyan-400 transition-transform group-hover:scale-110 group-hover:rotate-12 duration-300" />
                            <div className="absolute inset-0 bg-cyan-400 blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-100 transition-colors">
                            Viral Optimizer AI
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                onClick={(e) => scrollToSection(e, link.href)}
                                className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-cyan-400 after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Button (Desktop) */}
                    <div className="hidden lg:block">
                        <a 
                            href="#tool"
                            onClick={(e) => scrollToSection(e, '#tool')}
                            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2.5 px-6 rounded-full transition duration-300 text-sm shadow-[0_0_15px_rgba(8,145,178,0.5)] hover:shadow-[0_0_25px_rgba(8,145,178,0.7)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
                        >
                            Get Started
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        className="lg:hidden text-slate-300 hover:text-white p-2 z-50 focus:outline-none"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div 
                className={`fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-40 transition-transform duration-300 ease-in-out lg:hidden flex flex-col items-center justify-center space-y-8 ${
                    isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {navLinks.map((link) => (
                    <a 
                        key={link.name} 
                        href={link.href} 
                        onClick={(e) => scrollToSection(e, link.href)}
                        className="text-2xl font-bold text-slate-300 hover:text-cyan-400 transition-colors"
                    >
                        {link.name}
                    </a>
                ))}
                <a 
                    href="#tool"
                    onClick={(e) => scrollToSection(e, '#tool')}
                    className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-10 rounded-full transition duration-300 text-lg shadow-[0_0_20px_rgba(8,145,178,0.5)]"
                >
                    Get Started
                </a>
            </div>
        </header>
    );
};
