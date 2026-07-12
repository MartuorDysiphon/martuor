import React from 'react';
import { KeyRound } from 'lucide-react';
import styles from './ConfigNotice.module.css';

/**
 * Shown instead of a blank screen when Clerk hasn't been configured yet.
 * ClerkProvider hard-crashes without a publishable key, so we check for
 * it ourselves before ever mounting ClerkProvider.
 */
export default function ConfigNotice() {
  return (
    <div className={styles.screen}>
      <div className={styles.card}>
        <div className={styles.logoMark}>
          <img src="/assets/martuor-logo.png" alt="Martuor" />
        </div>
        <div className={styles.iconBadge}><KeyRound /></div>
        <h1>Clerk isn't configured yet</h1>
        <p>
          Martuor is gated behind Clerk authentication, and no publishable key
          was found in your environment.
        </p>
        <ol>
          <li>Create a free app at <code>dashboard.clerk.com</code></li>
          <li>Copy the <strong>Publishable key</strong> from API Keys</li>
          <li>Add it to <code>.env</code> as <code>REACT_APP_CLERK_PUBLISHABLE_KEY</code></li>
          <li>Restart <code>npm start</code></li>
        </ol>
      </div>
    </div>
  );
}
