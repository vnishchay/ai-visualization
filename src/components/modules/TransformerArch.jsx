import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Zap, Layers, RefreshCw, GitMerge, Eye } from 'lucide-react';
import { cn } from '../../lib/utils';

const ATTENTION_SENTENCE_1 = "The animal didn't cross the street because it was too tired";
const ATTENTION_SENTENCE_2 = "The animal didn't cross the street because it was too wide";

export default function TransformerArch() {
    const [activeTab, setActiveTab] = useState('attention'); // 'attention', 'seq2seq', 'arch'
    const [sentenceType, setSentenceType] = useState('tired'); // 'tired' or 'wide'
    const [hoveredWordIndex, setHoveredWordIndex] = useState(null);

    // Seq2Seq State
    const [isAnimating, setIsAnimating] = useState(false);
    const [seqStep, setSeqStep] = useState(0);

    const currentSentence = sentenceType === 'tired' ? ATTENTION_SENTENCE_1 : ATTENTION_SENTENCE_2;
    const words = currentSentence.split(' ');

    // Hardcoded attention weights for the demo
    // "it" (index 7) should attend to "animal" (index 1) if "tired"
    // "it" (index 7) should attend to "street" (index 5) if "wide"
    const getAttentionScore = (sourceIdx, targetIdx) => {
        if (sourceIdx === targetIdx) return 0.8; // Self attention is usually high

        // The word "it" (index 7)
        if (sourceIdx === 7) {
            if (sentenceType === 'tired' && targetIdx === 1) return 0.9; // it -> animal
            if (sentenceType === 'wide' && targetIdx === 5) return 0.9; // it -> street
        }

        // Default low attention
        return 0.1;
    };

    // Seq2Seq Animation
    useEffect(() => {
        if (!isAnimating) return;

        const interval = setInterval(() => {
            setSeqStep(prev => {
                if (prev >= 10) {
                    setIsAnimating(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isAnimating]);

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Transformers & Attention</h1>
                <p className="text-slate-600 text-lg">
                    The architecture that changed everything. Transformers don't read left-to-right.
                    They use <span className="font-semibold text-indigo-600">Self-Attention</span> to look at the entire sentence at once and understand relationships.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-slate-200 overflow-x-auto">
                {[
                    { id: 'attention', label: 'Self-Attention Mechanism', icon: Eye },
                    { id: 'seq2seq', label: 'Encoder-Decoder (Seq2Seq)', icon: RefreshCw },
                    { id: 'arch', label: 'Full Architecture', icon: Layers },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => { setActiveTab(tab.id); setIsAnimating(false); }}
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
                <div className="md:col-span-12 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 min-h-[500px] relative">

                    {/* SELF ATTENTION VIEW */}
                    {activeTab === 'attention' && (
                        <div className="flex flex-col items-center gap-12">
                            <div className="flex gap-4 mb-8">
                                <button
                                    onClick={() => setSentenceType('tired')}
                                    className={cn("px-4 py-2 rounded-lg text-sm font-medium border", sentenceType === 'tired' ? "bg-indigo-50 border-indigo-500 text-indigo-700" : "bg-white border-slate-200")}
                                >
                                    Scenario A: "...too tired"
                                </button>
                                <button
                                    onClick={() => setSentenceType('wide')}
                                    className={cn("px-4 py-2 rounded-lg text-sm font-medium border", sentenceType === 'wide' ? "bg-indigo-50 border-indigo-500 text-indigo-700" : "bg-white border-slate-200")}
                                >
                                    Scenario B: "...too wide"
                                </button>
                            </div>

                            <div className="relative w-full max-w-4xl h-[300px] flex items-center justify-center">
                                {/* Words Row */}
                                <div className="flex justify-between w-full px-12 relative z-10">
                                    {words.map((word, idx) => (
                                        <div
                                            key={idx}
                                            onMouseEnter={() => setHoveredWordIndex(idx)}
                                            onMouseLeave={() => setHoveredWordIndex(null)}
                                            className={cn(
                                                "relative cursor-pointer transition-all px-2 py-1 rounded",
                                                hoveredWordIndex === idx ? "bg-indigo-600 text-white scale-110 z-20" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                                            )}
                                        >
                                            <span className="font-mono text-lg">{word}</span>

                                            {/* Attention Lines */}
                                            {hoveredWordIndex !== null && hoveredWordIndex !== idx && (
                                                <svg className="absolute top-full left-1/2 w-[1000px] h-[200px] -translate-x-1/2 pointer-events-none overflow-visible">
                                                    <path
                                                        d={`M 500 0 Q 500 50, ${500 + (idx - hoveredWordIndex) * 80} 100`} // Simplified curve logic
                                                        fill="none"
                                                        stroke={hoveredWordIndex === 7 && ((sentenceType === 'tired' && idx === 1) || (sentenceType === 'wide' && idx === 5)) ? "#4f46e5" : "#cbd5e1"}
                                                        strokeWidth={getAttentionScore(hoveredWordIndex, idx) * 10}
                                                        strokeOpacity={getAttentionScore(hoveredWordIndex, idx)}
                                                    />
                                                </svg>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Connection Visualization (Simplified for React) */}
                                {/* Ideally we use a canvas or SVG overlay, but for this demo we'll use a description */}
                                <div className="absolute bottom-0 text-center text-slate-500 text-sm">
                                    {hoveredWordIndex === 7 ? (
                                        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 animate-in fade-in slide-in-from-bottom-4">
                                            <p className="font-bold text-indigo-700 mb-1">Resolving "it"</p>
                                            <p>
                                                The model pays attention to <strong>"{sentenceType === 'tired' ? 'animal' : 'street'}"</strong> because
                                                {sentenceType === 'tired' ? " animals get tired." : " streets are wide."}
                                            </p>
                                        </div>
                                    ) : (
                                        <p>Hover over a word (try <strong>"it"</strong>) to see which other words it "attends" to.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SEQ2SEQ VIEW */}
                    {activeTab === 'seq2seq' && (
                        <div className="flex flex-col items-center gap-8">
                            <button
                                onClick={() => { setSeqStep(0); setIsAnimating(true); }}
                                disabled={isAnimating}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
                            >
                                <RefreshCw className={cn("w-4 h-4", isAnimating && "animate-spin")} />
                                Translate: English to French
                            </button>

                            <div className="flex items-center gap-8 w-full max-w-4xl justify-center">
                                {/* Encoder */}
                                <div className="flex flex-col items-center gap-2">
                                    <div className="text-xs font-bold text-slate-400 uppercase">Encoder</div>
                                    <div className={cn("w-32 h-48 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-colors", seqStep < 3 ? "bg-indigo-50 border-indigo-500" : "bg-white border-slate-200")}>
                                        <div className="text-sm font-mono">I am happy</div>
                                        {seqStep < 3 && <div className="text-xs text-indigo-600 animate-pulse">Processing...</div>}
                                    </div>
                                </div>

                                {/* Context Vector */}
                                <div className="flex flex-col items-center gap-2">
                                    <ArrowRight className={cn("w-8 h-8 transition-colors", seqStep === 3 ? "text-indigo-600" : "text-slate-200")} />
                                    <div className={cn("w-16 h-16 rounded-lg border-2 flex items-center justify-center transition-all", seqStep >= 3 ? "bg-purple-100 border-purple-500 scale-110" : "bg-slate-50 border-slate-200")}>
                                        <span className="text-xs font-bold text-purple-700">Context</span>
                                    </div>
                                    <ArrowRight className={cn("w-8 h-8 transition-colors", seqStep > 3 ? "text-indigo-600" : "text-slate-200")} />
                                </div>

                                {/* Decoder */}
                                <div className="flex flex-col items-center gap-2">
                                    <div className="text-xs font-bold text-slate-400 uppercase">Decoder</div>
                                    <div className={cn("w-32 h-48 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-colors", seqStep > 3 ? "bg-emerald-50 border-emerald-500" : "bg-white border-slate-200")}>
                                        <div className="flex flex-col gap-1 text-sm font-mono font-bold text-emerald-700">
                                            {seqStep > 4 && <span>Je</span>}
                                            {seqStep > 5 && <span>suis</span>}
                                            {seqStep > 6 && <span>heureux</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 max-w-2xl text-sm text-slate-600">
                                <p>
                                    <strong>1. Encode:</strong> The Encoder reads the entire English sentence and compresses it into a "Context Vector" (a summary of the meaning).
                                </p>
                                <p className="mt-2">
                                    <strong>2. Decode:</strong> The Decoder takes this Context Vector and generates the French translation one word at a time.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* ARCHITECTURE VIEW */}
                    {activeTab === 'arch' && (
                        <div className="flex justify-center">
                            <div className="relative w-[400px] border-2 border-slate-200 rounded-2xl p-6 bg-slate-50">
                                <h3 className="text-center font-bold text-slate-900 mb-4">The Transformer Block</h3>

                                <div className="space-y-4">
                                    {/* Input */}
                                    <div className="flex justify-center">
                                        <div className="px-4 py-2 bg-white border border-slate-300 rounded shadow-sm text-sm">Input Embeddings</div>
                                    </div>

                                    <ArrowRight className="w-4 h-4 mx-auto rotate-90 text-slate-400" />

                                    {/* Positional Encoding */}
                                    <div className="flex justify-center">
                                        <div className="w-full p-2 bg-yellow-50 border border-yellow-200 rounded text-center text-xs font-medium text-yellow-800">
                                            + Positional Encoding
                                        </div>
                                    </div>

                                    <ArrowRight className="w-4 h-4 mx-auto rotate-90 text-slate-400" />

                                    {/* Multi-Head Attention */}
                                    <div className="p-4 bg-indigo-100 border border-indigo-300 rounded-xl text-center">
                                        <div className="font-bold text-indigo-800 mb-1">Multi-Head Attention</div>
                                        <div className="text-[10px] text-indigo-600">The "Smart" Part</div>
                                    </div>

                                    <ArrowRight className="w-4 h-4 mx-auto rotate-90 text-slate-400" />

                                    {/* Add & Norm */}
                                    <div className="p-2 bg-slate-200 rounded text-center text-xs font-mono">Add & Norm</div>

                                    <ArrowRight className="w-4 h-4 mx-auto rotate-90 text-slate-400" />

                                    {/* Feed Forward */}
                                    <div className="p-4 bg-blue-100 border border-blue-300 rounded-xl text-center">
                                        <div className="font-bold text-blue-800">Feed Forward</div>
                                    </div>

                                    <ArrowRight className="w-4 h-4 mx-auto rotate-90 text-slate-400" />

                                    {/* Output */}
                                    <div className="flex justify-center">
                                        <div className="px-4 py-2 bg-white border border-slate-300 rounded shadow-sm text-sm">Output Probabilities</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
