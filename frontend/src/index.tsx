import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // you can keep or comment this out
import App from './App';

const el = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(el);

root.render(<App />);
