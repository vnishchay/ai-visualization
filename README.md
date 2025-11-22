# AI Concepts Visualizer

A premium, interactive educational tool designed to visualize the core concepts behind modern Artificial Intelligence, from simple vectors to complex Transformers.

**[Live Demo](https://vnishchay.github.io/ai-visualization/)**

![Home Page](public/screenshots/home.png)

## 🚀 Overview

This application breaks down the "black box" of NLP (Natural Language Processing) into interactive, digestible modules. It is built for students, developers, and enthusiasts who want to understand *how* AI works, not just how to use it.

## ✨ Modules

### 1. Text to Vector
Understand how machines read language.
- **Tokenization**: See text split into atomic units.
- **Embeddings**: Watch words transform into numerical vectors.
- **Visualization**: Color-coded arrays representing high-dimensional data.

### 2. Vector Space
Visualize the "meaning" of words in space.
- **2D Projection**: See semantically similar words clustered together.
- **Vector Arithmetic**: Perform math on words (e.g., `King - Man + Woman = Queen`).

![Vector Space](public/screenshots/vector_space.png)

### 3. Vector Search (RAG)
Learn how search engines and RAG (Retrieval Augmented Generation) systems work.
- **Cosine Similarity**: See how the angle between vectors determines similarity.
- **Ranking**: Watch documents get ranked by their relevance to a query.

### 4. Neural Networks (ANN vs RNN)
Understand why standard networks fail at language.
- **Feed Forward (ANN)**: Visualize the limitations of fixed-input networks.
- **Recurrent (RNN)**: Watch a network with "memory" process a sentence word-by-word.

![Neural Networks](public/screenshots/neural_networks.png)

### 5. Advanced RNNs (LSTM)
Dive deeper into sequence modeling.
- **LSTM**: Look inside the cell to see Gates (Forget, Input, Output) in action.
- **Bi-Directional**: See how reading backwards helps context.

### 6. Transformers & Attention
The architecture behind ChatGPT.
- **Self-Attention**: The "It" Test. Hover over words to see attention weights change based on context.
- **Seq2Seq**: Watch an Encoder-Decoder model translate text.
- **Full Architecture**: A high-level blueprint of the Transformer block.

![Transformers](public/screenshots/transformers.png)

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM (HashRouter)

## 🏃‍♂️ Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/vnishchay/ai-visualization.git
   cd ai-visualization
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 📦 Deployment

This project is configured for GitHub Pages.

```bash
# Build and Deploy
npm run deploy
```

---

Built with ❤️ by [Nishchay](https://github.com/vnishchay)
