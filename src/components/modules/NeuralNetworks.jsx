import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, ArrowRight, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { cn } from '../../lib/utils';

const SENTENCES = [
    "I grew up in France so I speak French",
    "The food was bad but the service was good",
    "Artificial Intelligence is changing the world"
];

export default function NeuralNetworks() {
    const [activeTab, setActiveTab] = useState('ann'); // 'ann' or 'rnn'
    const [inputSentence, setInputSentence] = useState(SENTENCES[0]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [step, setStep] = useState(0);
    const [hiddenState, setHiddenState] = useState([]);
    const [logs, setLogs] = useState([]);

    const words = inputSentence.split(' ');

    const resetSimulation = () => {
        setIsAnimating(false);
        setStep(0);
        setHiddenState([]);
        setLogs([]);
    };

    const runSimulation = () => {
        resetSimulation();
        setIsAnimating(true);
    };

    useEffect(() => {
        if (!isAnimating) return;

        if (activeTab === 'ann') {
            // ANN Simulation Logic
            // ANN takes fixed input (e.g., 3 words). If more, it breaks or slides.
            // We'll simulate a "fixed window" approach or failure.
            let currentStep = 0;
            const interval = setInterval(() => {
                if (currentStep >= words.length) {
                    setIsAnimating(false);
                    clearInterval(interval);
                    return;
                }

                setStep(currentStep);

                // Logic: ANN treats each word independently or in fixed groups
                const word = words[currentStep];
                setLogs(prev => [...prev, `Processing: "${word}"`]);

                // Simulate "No Memory"
                if (currentStep > 0) {
                    setLogs(prev => [...prev, `⚠️ Forgot previous context!`]);
                }

                currentStep++;
            }, 1500);

            return () => clearInterval(interval);
        } else {
            // RNN Simulation Logic
            let currentStep = 0;
            const interval = setInterval(() => {
                if (currentStep >= words.length) {
                    setIsAnimating(false);
                    clearInterval(interval);
                    return;
                }

                setStep(currentStep);
                const word = words[currentStep];

                // Update Hidden State (Context)
                let contextUpdate = "";
                if (word === "France") contextUpdate = "Country: France";
                if (word === "food") contextUpdate = "Topic: Food";
                if (word === "bad") contextUpdate = "Sentiment: Negative";
                if (word === "but") contextUpdate = "Signal: Contrast";
                if (word === "good") contextUpdate = "Sentiment: Positive";

                if (contextUpdate) {
                    setHiddenState(prev => [...prev, contextUpdate]);
                    setLogs(prev => [...prev, `🧠 Memory Updated: ${contextUpdate}`]);
                }

                // Prediction logic based on context
                if (word === "speak" && hiddenState.includes("Country: France")) {
                    setLogs(prev => [...prev, `✅ Prediction: "French" (using memory)`]);
                }

                currentStep++;
            }, 2000);

            return () => clearInterval(interval);
        }
    }, [isAnimating, activeTab, inputSentence]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Neural Networks & Sequences</h1>
                <p className="text-slate-600 text-lg">
                    Why do we need special networks for language? Standard Neural Networks (ANN) struggle with sequences because they have no memory.
                    Recurrent Neural Networks (RNN) solve this by remembering what they saw before.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-slate-200">
                <button
                    onClick={() => { setActiveTab('ann'); resetSimulation(); }}
                    className={cn(
                        "px-6 py-3 font-medium text-sm transition-colors border-b-2",
                        activeTab === 'ann'
                            ? "border-indigo-600 text-indigo-600"
                            : "border-transparent text-slate-500 hover:text-slate-700"
                    )}
                >
                    Feed Forward Network (ANN)
                </button>
                <button
                    onClick={() => { setActiveTab('rnn'); resetSimulation(); }}
                    className={cn(
                        "px-6 py-3 font-medium text-sm transition-colors border-b-2",
                        activeTab === 'rnn'
                            ? "border-indigo-600 text-indigo-600"
                            : "border-transparent text-slate-500 hover:text-slate-700"
                    )}
                >
                    Recurrent Neural Network (RNN)
                </button>
            </div>

            <div className="grid md:grid-cols-12 gap-8">
                {/* Left: Visualization */}
                <div className="md:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 min-h-[500px] relative overflow-hidden">
                    {/* Input Selection */}
                    <div className="mb-8 flex gap-2">
                        <select
                            value={inputSentence}
                            onChange={(e) => { setInputSentence(e.target.value); resetSimulation(); }}
                            className="flex-1 p-2 border border-slate-300 rounded-lg text-sm"
                            disabled={isAnimating}
                        >
                            {SENTENCES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <button
                            onClick={runSimulation}
                            disabled={isAnimating}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {isAnimating ? "Running..." : "Run Simulation"}
                        </button>
                    </div>

                    {/* Network Visualization */}
                    <div className="flex items-center justify-center h-full pb-20">
                        {activeTab === 'ann' ? (
                            <div className="flex gap-12 items-center">
                                {/* Input Layer */}
                                <div className="flex flex-col gap-4">
                                    <div className="text-xs font-bold text-slate-400 text-center uppercase">Input</div>
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <div key={i} className={cn(
                                            "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all",
                                            isAnimating && step % 3 === i ? "bg-indigo-100 border-indigo-500 scale-110" : "bg-slate-50 border-slate-300"
                                        )}>
                                            <div className="w-2 h-2 bg-slate-400 rounded-full" />
                                        </div>
                                    ))}
                                </div>

                                {/* Connections */}
                                <div className="w-16 h-32 border-y border-slate-200 relative opacity-20">
                                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(45deg, transparent 45%, #94a3b8 45%, #94a3b8 55%, transparent 55%)', backgroundSize: '10px 10px' }}></div>
                                </div>

                                {/* Hidden Layer */}
                                <div className="flex flex-col gap-4">
                                    <div className="text-xs font-bold text-slate-400 text-center uppercase">Hidden</div>
                                    {Array.from({ length: 4 }).map((_, i) => (
                                        <div key={i} className="w-12 h-12 rounded-full bg-slate-50 border-2 border-slate-300 flex items-center justify-center">
                                            <div className="w-2 h-2 bg-slate-400 rounded-full" />
                                        </div>
                                    ))}
                                </div>

                                {/* Connections */}
                                <div className="w-16 h-32 border-y border-slate-200 relative opacity-20">
                                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(-45deg, transparent 45%, #94a3b8 45%, #94a3b8 55%, transparent 55%)', backgroundSize: '10px 10px' }}></div>
                                </div>

                                {/* Output Layer */}
                                <div className="flex flex-col gap-4">
                                    <div className="text-xs font-bold text-slate-400 text-center uppercase">Output</div>
                                    <div className="w-12 h-12 rounded-full bg-slate-50 border-2 border-slate-300 flex items-center justify-center">
                                        <div className="w-2 h-2 bg-slate-400 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-8">
                                {/* RNN Cell */}
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-2xl bg-white border-2 border-indigo-600 shadow-lg flex items-center justify-center relative z-10">
                                        <div className="text-center">
                                            <BrainCircuit className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                                            <span className="font-bold text-slate-900">RNN Cell</span>
                                        </div>
                                    </div>

                                    {/* Recurrent Loop */}
                                    <motion.div
                                        className="absolute -top-6 -right-6 w-24 h-24 border-2 border-indigo-300 rounded-full -z-0"
                                        style={{ borderLeftColor: 'transparent', borderBottomColor: 'transparent' }}
                                        animate={isAnimating ? { rotate: 360 } : {}}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    />
                                    <div className="absolute -top-8 -right-0 text-xs font-bold text-indigo-500 bg-white px-1">Memory</div>
                                </div>

                                {/* Flow Visualization */}
                                <div className="flex items-center gap-4">
                                    <div className="text-center">
                                        <div className="text-xs font-bold text-slate-400 uppercase mb-2">Current Input</div>
                                        <div className="px-4 py-2 bg-slate-100 rounded-lg border border-slate-200 font-mono min-w-[100px]">
                                            {isAnimating && words[step] ? words[step] : "..."}
                                        </div>
                                    </div>
                                    <ArrowRight className="w-6 h-6 text-slate-300" />
                                    <div className="text-center">
                                        <div className="text-xs font-bold text-slate-400 uppercase mb-2">Hidden State</div>
                                        <div className="px-4 py-2 bg-amber-50 rounded-lg border border-amber-200 font-mono min-w-[100px] text-amber-700 text-xs text-left h-[100px] overflow-y-auto">
                                            {hiddenState.length > 0 ? hiddenState.map((h, i) => <div key={i}>• {h}</div>) : <span className="text-slate-400 italic">Empty</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Explanation & Logs */}
                <div className="md:col-span-4 space-y-6">
                    <div className={cn(
                        "p-6 rounded-xl border",
                        activeTab === 'ann' ? "bg-red-50 border-red-100" : "bg-emerald-50 border-emerald-100"
                    )}>
                        <h3 className={cn(
                            "font-bold flex items-center gap-2 mb-2",
                            activeTab === 'ann' ? "text-red-800" : "text-emerald-800"
                        )}>
                            {activeTab === 'ann' ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                            {activeTab === 'ann' ? "The Limitation" : "The Solution"}
                        </h3>
                        <p className={cn(
                            "text-sm",
                            activeTab === 'ann' ? "text-red-700" : "text-emerald-700"
                        )}>
                            {activeTab === 'ann'
                                ? "Feed Forward networks process inputs independently. They don't know that the word 'French' is related to 'France' if 'France' appeared 5 steps ago. They have no memory of the past."
                                : "RNNs have a 'Hidden State' that acts as a short-term memory. Information from previous steps loops back into the network, allowing it to understand context over time."
                            }
                        </p>
                    </div>

                    <div className="bg-slate-900 rounded-xl p-4 text-slate-300 font-mono text-xs h-[300px] overflow-y-auto">
                        <div className="text-slate-500 mb-2 border-b border-slate-700 pb-2">Simulation Logs</div>
                        {logs.map((log, i) => (
                            <div key={i} className="mb-1">
                                <span className="text-slate-600">[{i}]</span> {log}
                            </div>
                        ))}
                        {logs.length === 0 && <div className="text-slate-600 italic">Ready to start...</div>}
                    </div>
                </div>
            </div>
        </div>
    );
}
