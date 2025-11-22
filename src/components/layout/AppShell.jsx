import React from 'react';
import { Header } from './Header';

export function AppShell({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header />
            <main className="flex-1 container mx-auto px-4 py-8">
                {children}
            </main>
            <footer className="border-t border-slate-200 py-6 bg-white">
                <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
                    <p>Interactive AI Concepts Visualizer</p>
                </div>
            </footer>
        </div>
    );
}
