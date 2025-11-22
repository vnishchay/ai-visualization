import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import Home from './components/modules/Home';
import TextToVector from './components/modules/TextToVector';
import VectorSpace from './components/modules/VectorSpace';
import VectorSearch from './components/modules/VectorSearch';
import NeuralNetworks from './components/modules/NeuralNetworks';
import AdvancedRNNs from './components/modules/AdvancedRNNs';
import TransformerArch from './components/modules/TransformerArch';

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/text-to-vector" element={<TextToVector />} />
        <Route path="/vector-space" element={<VectorSpace />} />
        <Route path="/vector-search" element={<VectorSearch />} />
        <Route path="/neural-networks" element={<NeuralNetworks />} />
        <Route path="/advanced-rnns" element={<AdvancedRNNs />} />
        <Route path="/transformers" element={<TransformerArch />} />
      </Routes>
    </AppShell>
  );
}

export default App;
