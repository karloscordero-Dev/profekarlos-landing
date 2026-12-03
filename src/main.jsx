import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const rootEl = document.getElementById('root');
const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
const prerenderPath = rootEl.getAttribute('data-prerender-path');

const app = (
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

if (rootEl.hasChildNodes() && prerenderPath === normalizedPath) {
    ReactDOM.hydrateRoot(rootEl, app);
} else {
    ReactDOM.createRoot(rootEl).render(app);
}
