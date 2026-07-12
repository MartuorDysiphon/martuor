import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import App from './App.jsx';
import AuthGate from './components/AuthGate/AuthGate.jsx';
import ConfigNotice from './components/ConfigNotice/ConfigNotice.jsx';
import { AppDataProvider } from './context/AppDataContext.jsx';
import { ModalProvider } from './context/ModalContext.jsx';
import './styles/globals.css';

const CLERK_PUBLISHABLE_KEY = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY;

function Root() {
  // Never hard-crash into a blank screen if the key is missing —
  // show a clear, on-brand setup notice instead.
  if (!CLERK_PUBLISHABLE_KEY) {
    return <ConfigNotice />;
  }

  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <BrowserRouter>
        <AuthGate>
          <AppDataProvider>
            <ModalProvider>
              <App />
            </ModalProvider>
          </AppDataProvider>
        </AuthGate>
      </BrowserRouter>
    </ClerkProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
