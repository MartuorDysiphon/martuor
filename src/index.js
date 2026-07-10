import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AppDataProvider } from './context/AppDataContext.jsx';
import { ModalProvider } from './context/ModalContext.jsx';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppDataProvider>
        <ModalProvider>
          <App />
        </ModalProvider>
      </AppDataProvider>
    </BrowserRouter>
  </React.StrictMode>
);
