import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Network, Search, BrainCircuit, GitMerge, Zap } from 'lucide-react';

const ModuleCard = ({ title, description, icon: Icon, to, color }) => (
    <Link
        to={to}
        className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-indigo-500/50"
    >
        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
            <Icon className="w-24 h-24" />
        </div>
        <div className="relative z-10">
            <div className={`w-12 h-12 rounded-xl ${color} bg-opacity-10 flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 mb-4">{description}</p>
            <div className="flex items-center text-sm font-medium text-indigo-600 group-hover:translate-x-1 transition-transform">
                Start Module <ArrowRight className="w-4 h-4 ml-1" />
            </div>
        </div>
    </Link>
);

export default function Home() {
    return (
        <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto py-12">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                    Visualize How AI Understands Language
                </h1>
                <p className="text-lg text-slate-600 mb-8">
                    Interactive modules to help you understand Word Embeddings, Vector Spaces, and Semantic Search.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <ModuleCard
                    title="Text to Vector"
                    description="See how sentences are broken down into tokens and converted into numerical vectors."
                    icon={Layers}
                    to="/text-to-vector"
                    color="bg-blue-500"
                />
                <ModuleCard
                    title="Vector Space"
                    description="Explore how words relate to each other in a multi-dimensional space."
                    icon={Network}
                    to="/vector-space"
                    color="bg-purple-500"
                />
                <ModuleCard
                    title="Vector Search"
                    description="Understand how RAG systems find relevant documents using math."
                    icon={Search}
                    to="/vector-search"
                    color="bg-emerald-500"
                />
                <ModuleCard
                    title="Neural Networks"
                    description="See why standard networks fail at language and how RNNs fix it with memory."
                    icon={BrainCircuit}
                    to="/neural-networks"
                    color="bg-amber-500"
                />
                <ModuleCard
                    title="Advanced RNNs"
                    description="Explore LSTMs and Bi-Directional networks that solve the memory problem."
                    icon={GitMerge}
                    to="/advanced-rnns"
                    color="bg-orange-500"
                />
                <ModuleCard
                    title="Transformers"
                    description="The modern architecture behind ChatGPT. See Self-Attention in action."
                    icon={Zap}
                    to="/transformers"
                    color="bg-pink-500"
                />
            </div>
        </div>
    );
}
