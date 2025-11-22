import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RefreshCw, GitMerge, BrainCircuit, XCircle, PlusCircle, ArrowUpCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

const SENTENCE = ["The", "cat", "sat", "on", "the", "mat"];

export default function AdvancedRNNs() {
    const [activeTab, setActiveTab] = useState('unrolled'); // 'unrolled', 'lstm', 'birnn'
    const [isAnimating, setIsAnimating] = useState(false);
    const [step, setStep] = useState(-1);

    // LSTM specific states
    const [cellState, setCellState] = useState(0.5); // Abstract representation of "memory"
    const [hiddenState, setHiddenState] = useState(0);

    const resetSimulation = () => {
        setIsAnimating(false);
        setStep(-1);
        setCellState(0.5);
        setHiddenState(0);
    };

    const runSimulation = () => {
        resetSimulation();
        setIsAnimating(true);
        setStep(0);
    };

    useEffect(() => {
        if (!isAnimating || step >= SENTENCE.length) {
            if (step >= SENTENCE.length) setIsAnimating(false);
            return;
        }

        const timer = setTimeout(() => {
            setStep(prev => prev + 1);
        }, activeTab === 'lstm' ? 3000 : 1500); // LSTM needs more time to show gates

        return () => clearTimeout(timer);
    }, [isAnimating, step, activeTab]);

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Advanced Recurrent Networks</h1>
                <p className="text-slate-600 text-lg">
                    Standard RNNs have a "vanishing gradient" problem (they forget too quickly).
                    Advanced architectures like <span className="font-semibold text-indigo-600">LSTMs</span> and <span className="font-semibold text-indigo-600">Bi-Directional RNNs</span> solve this.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-slate-200 overflow-x-auto">
                {[
                    { id: 'unrolled', label: 'Unrolled RNN', icon: RefreshCw },
                    { id: 'lstm', label: 'LSTM (Long Short-Term Memory)', icon: BrainCircuit },
                    { id: 'birnn', label: 'Bi-Directional RNN', icon: GitMerge },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => { setActiveTab(tab.id); resetSimulation(); }}
                        className={cn(
                            "px-6 py-3 font-medium text-sm transition-colors border-b-2 flex items-center gap-2 whitespace-nowrap",
                            activeTab === tab.id
                                ? "border-indigo-600 text-indigo-600"
                                : "border-transparent text-slate-500 hover:text-slate-700"
                        )}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="grid md:grid-cols-12 gap-8">
                {/* Main Visualization Area */}
                <div className="md:col-span-12 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 min-h-[400px] relative overflow-hidden flex flex-col items-center">

                    {/* Controls */}
                    <div className="absolute top-6 right-6 z-10">
                        <button
                            onClick={runSimulation}
                            disabled={isAnimating}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
                        >
                            {isAnimating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                            {isAnimating ? "Processing..." : "Start Simulation"}
                        </button>
                    </div>

                    {/* UNROLLED RNN VIEW */}
                    {activeTab === 'unrolled' && (
                        <div className="w-full flex flex-col items-center justify-center pt-10">
                            <div className="flex items-center gap-4 overflow-x-auto max-w-full p-4">
                                {SENTENCE.map((word, idx) => (
                                    <div key={idx} className="flex items-center">
                                        {/* Time Step Node */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{
                                                opacity: step >= idx ? 1 : 0.3,
                                                y: step >= idx ? 0 : 20,
                                                scale: step === idx ? 1.1 : 1
                                            }}
                                            className="flex flex-col items-center gap-2"
                                        >
                                            {/* Input Word */}
                                            <div className="text-xs font-bold text-slate-400 uppercase mb-2">t={idx}</div>
                                            <div className="px-3 py-1 bg-slate-100 rounded text-sm font-mono border border-slate-200">{word}</div>
                                            <ArrowRight className="w-4 h-4 rotate-90 text-slate-300" />

                                            {/* Hidden State Node */}
                                            <div className={cn(
                                                "w-16 h-16 rounded-full border-2 flex items-center justify-center shadow-sm transition-colors relative",
                                                step >= idx ? "bg-indigo-100 border-indigo-500 text-indigo-700" : "bg-white border-slate-200"
                                            )}>
                                                <span className="font-bold">h<sub>{idx}</sub></span>

                                                {/* Output Arrow */}
                                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                                                    <ArrowRight className="w-4 h-4 -rotate-90 text-slate-300" />
                                                    <div className={cn(
                                                        "text-[10px] bg-white border px-1 rounded opacity-0 transition-opacity",
                                                        step >= idx ? "opacity-100" : ""
                                                    )}>y<sub>{idx}</sub></div>
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Connection to next step */}
                                        {idx < SENTENCE.length - 1 && (
                                            <motion.div
                                                className="w-12 h-0.5 bg-slate-300 mt-8"
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: step > idx ? 1 : 0 }}
                                                style={{ originX: 0 }}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <p className="mt-12 text-slate-500 text-center max-w-lg">
                                <strong>Unrolled View:</strong> This shows how the RNN processes the sequence over time.
                                Each step takes the current word AND the hidden state from the previous step.
                            </p>
                        </div>
                    )}

                    {/* LSTM VIEW */}
                    {activeTab === 'lstm' && (
                        <div className="w-full max-w-3xl">
                            <div className="relative bg-slate-50 rounded-3xl border-2 border-slate-300 p-8 h-[400px]">
                                <div className="absolute top-4 left-4 font-bold text-slate-400">LSTM Cell</div>

                                {/* Cell State Line (The Conveyor Belt) */}
                                <div className="absolute top-12 left-0 right-0 h-2 bg-slate-200 z-0"></div>
                                <motion.div
                                    className="absolute top-12 left-0 h-2 bg-indigo-500 z-10"
                                    initial={{ width: "0%" }}
                                    animate={{ width: isAnimating ? "100%" : "0%" }}
                                    transition={{ duration: 2, ease: "linear", repeat: isAnimating ? Infinity : 0 }}
                                />

                                <div className="grid grid-cols-3 gap-8 h-full pt-12 relative z-20">
                                    {/* Forget Gate */}
                                    <div className="flex flex-col items-center justify-end gap-2 group">
                                        <div className={cn("p-4 rounded-xl border-2 transition-all bg-white", step >= 0 && step % 3 === 0 ? "border-red-500 shadow-red-100 shadow-lg scale-105" : "border-slate-200")}>
                                            <XCircle className={cn("w-8 h-8", step >= 0 && step % 3 === 0 ? "text-red-500" : "text-slate-300")} />
                                        </div>
                                        <span className="text-xs font-bold text-slate-500">Forget Gate</span>
                                        <p className="text-[10px] text-center text-slate-400">"Should I keep old memories?"</p>
                                    </div>

                                    {/* Input Gate */}
                                    <div className="flex flex-col items-center justify-end gap-2 group">
                                        <div className={cn("p-4 rounded-xl border-2 transition-all bg-white", step >= 0 && step % 3 === 1 ? "border-emerald-500 shadow-emerald-100 shadow-lg scale-105" : "border-slate-200")}>
                                            <PlusCircle className={cn("w-8 h-8", step >= 0 && step % 3 === 1 ? "text-emerald-500" : "text-slate-300")} />
                                        </div>
                                        <span className="text-xs font-bold text-slate-500">Input Gate</span>
                                        <p className="text-[10px] text-center text-slate-400">"What new info matters?"</p>
                                    </div>

                                    {/* Output Gate */}
                                    <div className="flex flex-col items-center justify-end gap-2 group">
                                        <div className={cn("p-4 rounded-xl border-2 transition-all bg-white", step >= 0 && step % 3 === 2 ? "border-blue-500 shadow-blue-100 shadow-lg scale-105" : "border-slate-200")}>
                                            <ArrowUpCircle className={cn("w-8 h-8", step >= 0 && step % 3 === 2 ? "text-blue-500" : "text-slate-300")} />
                                        </div>
                                        <span className="text-xs font-bold text-slate-500">Output Gate</span>
                                        <p className="text-[10px] text-center text-slate-400">"What to pass to next step?"</p>
                                    </div>
                                </div>

                                {/* Input Visualization */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                                    <ArrowRight className="w-6 h-6 -rotate-90 text-slate-300 mb-2" />
                                    <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm font-mono text-lg font-bold text-indigo-600">
                                        {step >= 0 && step < SENTENCE.length ? SENTENCE[step] : "..."}
                                    </div>
                                    <div className="text-xs font-bold text-slate-400 mt-1">Current Input (x<sub>t</sub>)</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* BI-DIRECTIONAL RNN VIEW */}
                    {activeTab === 'birnn' && (
                        <div className="w-full flex flex-col items-center justify-center gap-8">
                            {/* Forward Layer */}
                            <div className="flex items-center gap-2">
                                <div className="w-20 text-xs font-bold text-indigo-600 uppercase text-right">Forward</div>
                                {SENTENCE.map((word, idx) => (
                                    <motion.div
                                        key={`fwd-${idx}`}
                                        initial={{ opacity: 0.3 }}
                                        animate={{ opacity: step >= idx ? 1 : 0.3, scale: step === idx ? 1.2 : 1 }}
                                        className="w-10 h-10 rounded-full bg-indigo-100 border border-indigo-300 flex items-center justify-center text-xs font-bold text-indigo-700"
                                    >
                                        →
                                    </motion.div>
                                ))}
                            </div>

                            {/* Input Words */}
                            <div className="flex items-center gap-2 pl-20">
                                {SENTENCE.map((word, idx) => (
                                    <div key={idx} className="w-10 text-center text-xs font-mono text-slate-500 -rotate-45 origin-center">
                                        {word}
                                    </div>
                                ))}
                            </div>

                            {/* Backward Layer */}
                            <div className="flex items-center gap-2">
                                <div className="w-20 text-xs font-bold text-pink-600 uppercase text-right">Backward</div>
                                {SENTENCE.map((word, idx) => (
                                    <motion.div
                                        key={`bwd-${idx}`}
                                        initial={{ opacity: 0.3 }}
                                        animate={{
                                            // Backward pass animation logic (simplified)
                                            opacity: step >= (SENTENCE.length - 1 - idx) ? 1 : 0.3,
                                            scale: step === (SENTENCE.length - 1 - idx) ? 1.2 : 1
                                        }}
                                        className="w-10 h-10 rounded-full bg-pink-100 border border-pink-300 flex items-center justify-center text-xs font-bold text-pink-700"
                                    >
                                        ←
                                    </motion.div>
                                ))}
                            </div>

                            {/* Output Merging */}
                            <div className="flex items-center gap-2 pl-20 pt-4 border-t border-slate-100">
                                {SENTENCE.map((_, idx) => (
                                    <div key={`out-${idx}`} className="w-10 flex justify-center">
                                        <div className={cn(
                                            "w-3 h-3 rounded-full transition-colors",
                                            step >= SENTENCE.length ? "bg-purple-500" : "bg-slate-200"
                                        )} />
                                    </div>
                                ))}
                            </div>
                            <p className="text-slate-500 text-sm max-w-lg text-center">
                                <strong>Bi-Directional:</strong> Reads the sentence from start-to-end AND end-to-start simultaneously.
                                This captures context from both the past and the future for every word.
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
