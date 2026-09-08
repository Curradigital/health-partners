'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { AssistantIcon } from './AssistantIcon';
import styles from './HealthAssistant.module.css';

// Load conversation logic only when a visitor opens the assistant.
const Assistant = dynamic(() => import('./HealthAssistant').then(module => module.HealthAssistant), {
  ssr: false,
  loading: () => <button className={styles.launcher} disabled aria-label="Opening HealthPartners Assistant" aria-busy="true"><AssistantIcon className={styles.launcherIcon} /></button>,
});

export function AssistantLauncher() {
  const [opened, setOpened] = useState(false);
  if (opened) return <Assistant initiallyOpen />;
  return <button type="button" className={styles.launcher} aria-label="Open HealthPartners Assistant" aria-haspopup="dialog" aria-expanded={false} onClick={() => setOpened(true)}>
    <AssistantIcon className={styles.launcherIcon} />
    <span className={styles.tooltip}>Ask HealthPartners</span>
  </button>;
}
