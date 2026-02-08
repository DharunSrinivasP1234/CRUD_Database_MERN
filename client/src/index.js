import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Toaster } from "react-hot-toast";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
     <Toaster />
  </React.StrictMode>
);


