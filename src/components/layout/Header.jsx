import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Layers, Search, Network, GitMerge, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';

const NavLink = ({ to, icon: Icon, children }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
        >
            <Icon className="w-4 h-4" />
            {children}
        </Link>
    );
};

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                        <BrainCircuit className="w-5 h-5" />
                    </div>
                    <span>AI Visualizer</span>
                </Link>

                <nav className="hidden md:flex items-center gap-2">
                    <NavLink to="/text-to-vector" icon={Layers}>Text to Vector</NavLink>
                    <NavLink to="/vector-space" icon={Network}>Vector Space</NavLink>
                    <NavLink to="/vector-search" icon={Search}>Vector Search</NavLink>
                    <NavLink to="/neural-networks" icon={BrainCircuit}>Neural Networks</NavLink>
                    <NavLink to="/advanced-rnns" icon={GitMerge}>Advanced RNNs</NavLink>
                    <NavLink to="/transformers" icon={Zap}>Transformers</NavLink>
                </nav>
            </div>
        </header>
    );
}

