// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { installDemo } from './demo/mockBackend';
import DemoBanner from './demo/DemoBanner';

const DEMO = import.meta.env.MODE === 'demo';
if (DEMO) installDemo();

// GitHub Pages cannot serve client-side routes, so the demo uses hash URLs.
const Router = DEMO ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Router>
            <App />
            {DEMO && <DemoBanner />}
        </Router>
    </React.StrictMode>
);
