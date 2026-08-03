import React from 'react';
import { SignedIn, SignedOut, SignIn, ClerkLoading, ClerkLoaded } from '@clerk/clerk-react';
import { IdCard, Wallet, Plane, ShieldCheck } from 'lucide-react';
import styles from './AuthGate.module.css';

const HIGHLIGHTS = [
  { icon: IdCard, title: 'Identity, sorted', text: 'Passports, IDs and visas. Verified and always on hand.' },
  { icon: Wallet, title: 'Every account, one place', text: 'Cards, FX, bills and subscriptions without the app-hopping.' },
  { icon: Plane, title: 'Move freely', text: 'Book flights and stays, manage every trip from one screen.' }
];

/**
 * Gates the entire app behind Clerk auth. Nothing in Martuor renders
 * until the visitor is signed in — signed-out visitors get a proper
 * branded split-screen sign-in experience instead of a bare Clerk widget.
 */
export default function AuthGate({ children }) {
  return (
    <>
      <ClerkLoading>
        <div className={styles.loadingScreen}>
          <div className={styles.loadingMark}>
            <img src="./martuor.png" alt="Martuor" />
          </div>
          <div className={styles.loadingBar}><span /></div>
        </div>
      </ClerkLoading>

      <ClerkLoaded>
        <SignedOut>
          <div className={styles.screen}>
            <div className={styles.hero}>
              <div className={styles.heroGlow} />
              <div className={styles.heroInner}>
                <div className={styles.heroLogo}>
                  <img src="./martuor.png" alt="Martuor" />
                </div>
                <h1>Your life, all in one Platform.</h1>
                <p className={styles.heroTagline}>
                  Identity, travel, money, housing, work and study. Martuor brings
                  every part of living across borders into a single, secure account.
                </p>
                <ul className={styles.highlights}>
                  {HIGHLIGHTS.map((h) => (
                    <li key={h.title}>
                      <div className={styles.highlightIcon}><h.icon /></div>
                      <div>
                        <div className={styles.highlightTitle}>{h.title}</div>
                        <div className={styles.highlightText}>{h.text}</div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className={styles.heroFoot}><ShieldCheck /> Secured &amp; verified with Clerk</div>
              </div>
            </div>

            <div className={styles.authPane}>
              <div className={styles.authPaneInner}>
                <div className={styles.mobileLogo}>
                  <img src="./martuor.png" alt="Martuor" />
                </div>
                <div className={styles.authHead}>
                  <h2>Welcome back</h2>
                  <p>Sign in to continue to your account.</p>
                </div>
                <div className={styles.signInCard}>
                  <SignIn
                    routing="virtual"
                    appearance={{
                      variables: {
                        colorPrimary: '#ffffff',
                        colorBackground: 'transparent',
                        colorText: '#f2f2f4',
                        colorTextSecondary: '#8b8b93',
                        colorInputBackground: '#17171b',
                        colorInputText: '#f2f2f4',
                        colorDanger: '#ffffff',
                        borderRadius: '14px',
                        fontFamily: 'Inter, -apple-system, sans-serif'
                      },
                      elements: {
                        rootBox: { width: '100%' },
                        card: { boxShadow: 'none', background: 'transparent', width: '100%', padding: '20px' },
                        header: { display: 'none' },
                        socialButtonsBlockButton: {
                          background: '#f2f2f4', border: '1.5px solid rgba(255,255,255,.09)', borderRadius: '100px', color: '#000000',
                          '&:hover': { background: 'linear-gradient(to bottom, #000000, #009db8 50%, #009db8)', color: '#ffffff' }
                        },
                        formButtonPrimary: {
                          background: '#ffffff', color: '#000000', borderRadius: '100px',
                          fontSize: '.82rem', fontWeight: 600, boxShadow: 'none',
                          '&:hover': { background: '#f2f2f4' }
                        },
                        formFieldInput: { background: '#17171b', border: '1.5px solid rgba(255,255,255,.09)', borderRadius: '12px' },
                        footerActionLink: { color: '#ffffff' },
                        dividerLine: { background: 'rgba(255,255,255,.09)' },
                        dividerText: { color: '#65656d' },
                        identityPreviewText: { color: '#f2f2f4' },
                        formFieldLabel: { color: '#8b8b93' }
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </SignedOut>
        <SignedIn>{children}</SignedIn>
      </ClerkLoaded>
    </>
  );
}
