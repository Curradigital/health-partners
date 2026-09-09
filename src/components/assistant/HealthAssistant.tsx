'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, Maximize2, MessageCircle, Minimize2, SquarePen, X } from 'lucide-react';
import { AssistantIcon } from './AssistantIcon';
import styles from './HealthAssistant.module.css';

type Message = { role: 'user' | 'assistant'; text: string };
const suggestions = [
  'What can help prevent back pain?',
  'What is high blood pressure?',
  'How can I improve workplace wellbeing?',
  'What should I know about antenatal care?',
];

export function HealthAssistant({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const pending = useRef<AbortController | null>(null);
  const restoreComposerFocus = useRef(false);

  useEffect(() => () => pending.current?.abort(), []);
  useEffect(() => {
    if (!open) return;
    const panel = dialog.current;
    const trigger = launcher.current;
    panel?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      panel?.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const area = scrollArea.current;
    if (area) area.scrollTop = area.scrollHeight;
    if (open && restoreComposerFocus.current) {
      composer.current?.focus({ preventScroll: true });
      restoreComposerFocus.current = false;
    }
  }, [messages, busy, error, open]);

  // Keep the composer above mobile software keyboards, including browsers where
  // dvh still measures the layout viewport rather than the visual viewport.
  useEffect(() => {
    if (!open || !window.visualViewport) return;
    const viewport = window.visualViewport;
    const resize = () => {
      dialog.current?.style.setProperty('--assistant-height', `${viewport.height}px`);
      dialog.current?.style.setProperty('--assistant-top', `${viewport.offsetTop}px`);
    };
    resize();
    viewport.addEventListener('resize', resize);
    viewport.addEventListener('scroll', resize);
    return () => { viewport.removeEventListener('resize', resize); viewport.removeEventListener('scroll', resize); };
  }, [open]);

  function clearConversation() {
    pending.current?.abort();
    pending.current = null;
    restoreComposerFocus.current = true;
    setMessages([]); setDraft(''); setError(''); setBusy(false);
  }

  async function send(value: string, retry = false) {
    const question = value.trim();
    if (pending.current || question.length < 2 || question.length > 2000) return;
    const controller = new AbortController();
    pending.current = controller;
    // An unanswered message is replaced on a new submission, or reused on retry.
    const completed = messages.at(-1)?.role === 'user' ? messages.slice(0, -1) : messages;
    const history = completed.slice(-12);
    const base = [...completed, { role: 'user', text: question } as Message];
    if (!retry) { restoreComposerFocus.current = true; setMessages(base); setDraft(''); }
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/knowledge-hub', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(55000)]),
      });
      // Errors raised before the answer starts are sent as JSON with a status code.
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Unable to answer right now. Please try again.');
      }
      if (!response.body) throw new Error('No answer was returned. Please try again.');
      // The answer arrives as newline-delimited JSON events: {t}, {done}, {error}.
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let answer = '';
      let streamError = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          if (!line.trim()) continue;
          let event: { t?: string; done?: boolean; error?: string };
          try { event = JSON.parse(line); } catch { continue; }
          if (typeof event.t === 'string') {
            answer += event.t;
            if (pending.current === controller) setMessages([...base, { role: 'assistant', text: answer }]);
          } else if (event.error) {
            streamError = event.error;
          }
        }
      }
      if (pending.current === controller) {
        if (!answer.trim()) throw new Error(streamError || 'No answer was returned. Please try again.');
        setMessages([...base, { role: 'assistant', text: answer }]);
        if (streamError) setError(streamError);
      }
    } catch (cause) {
      if (pending.current === controller && !controller.signal.aborted) {
        setError(cause instanceof Error && !['TimeoutError', 'TypeError'].includes(cause.name) ? cause.message : 'Could not connect to the assistant. Please try again.');
      }
    } finally {
      if (pending.current === controller) { pending.current = null; setBusy(false); }
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(draft);
  }

  const input = (
    <form onSubmit={submit} className={styles.composer} aria-busy={busy}>
      <label htmlFor="assistant-question" className="sr-only">Ask a health question</label>
      <textarea id="assistant-question" ref={composer} value={draft} onChange={event => setDraft(event.target.value)}
        placeholder={messages.length ? 'Ask a follow-up question...' : 'Ask a question...'} required minLength={2} maxLength={2000} rows={2}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); if (!busy) void send(draft); }
        }} />
      <div className={styles.composerBottom}>
        <span className={styles.counter}>{draft.length > 1800 ? `${draft.length}/2,000` : ''}</span>
        <button type="submit" className={styles.send} aria-label="Send question" disabled={busy || draft.trim().length < 2}><ArrowUp size={19} aria-hidden="true" /></button>
      </div>
    </form>
  );

  return <>
    <button ref={launcher} type="button" className={styles.launcher} aria-label="Open HealthPartners Assistant" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
      <AssistantIcon className={styles.launcherIcon} />
      <span className={styles.tooltip}>Ask HealthPartners</span>
    </button>
    {open && <dialog ref={dialog} className={`${styles.panel} ${expanded ? styles.expanded : ''}`} aria-labelledby="assistant-title" aria-describedby="assistant-note" onCancel={event => { event.preventDefault(); setOpen(false); }} onKeyDown={event => {
      if (event.key !== 'Tab') return;
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), textarea')).filter(element => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }}>
      <header className={styles.toolbar}>
        <button type="button" aria-label="New conversation" title="New conversation" onClick={clearConversation}><SquarePen size={19} aria-hidden="true" /></button>
        <div className={styles.toolbarRight}>
          <button type="button" className={styles.expandButton} aria-label={expanded ? 'Collapse assistant' : 'Expand assistant'} onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize2 size={19} aria-hidden="true" /> : <Maximize2 size={19} aria-hidden="true" />}</button>
          <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}><X size={21} aria-hidden="true" /></button>
        </div>
      </header>
      <div ref={scrollArea} className={styles.scrollArea}>
        <div className={messages.length ? styles.compactIdentity : styles.identity}>
          <AssistantIcon className={styles.brandIcon} />
          <h2 id="assistant-title">HealthPartners Assistant</h2>
        </div>
        {!messages.length ? <div className={styles.welcome}>
          {input}
          <div className={styles.suggestions} aria-label="Suggested health questions">
            {suggestions.map(question => <button key={question} type="button" onClick={() => void send(question)}><MessageCircle size={17} aria-hidden="true" /><span>{question}</span></button>)}
          </div>
        </div> : <div className={styles.conversation} role="log" aria-label="Conversation" aria-live="polite">
          {messages.map((message, index) => <div key={index} className={message.role === 'user' ? styles.userMessage : styles.assistantMessage}>
            <span className="sr-only">{message.role === 'user' ? 'You' : 'HealthPartners Assistant'}: </span>
            {message.text.split(/\n\s*\n/).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
          </div>)}
        </div>}
        {busy && !(messages.at(-1)?.role === 'assistant' && messages.at(-1)?.text) && <p role="status" className={styles.status}>Preparing your answer<span className={styles.dots}>...</span></p>}
        {error && <div className={styles.error}><p role="alert">{error}</p><button type="button" onClick={() => void send(messages.at(-1)?.text || '', true)}>Try again</button></div>}
      </div>
      <footer className={styles.panelFooter}>
        {messages.length > 0 && input}
        <p id="assistant-note">AI-generated information, not medical advice.</p>
      </footer>
    </dialog>}
  </>;
}
