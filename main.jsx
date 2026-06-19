import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// CO1: Analyze modern front-end architectures - React rendering pipelines and virtual DOM (V reconciliation).
// The ReactDOM.createRoot call establishes the root container, enabling React's component-driven 
// reconciliation engine (Fiber) to track changes and patch the actual DOM selectively.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
