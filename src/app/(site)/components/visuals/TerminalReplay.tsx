'use client';

import { useEffect, useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCopy, faRotateRight } from '@fortawesome/free-solid-svg-icons';
import { useInView, useReducedMotion } from './useInView';

type Line = { kind: 'cmd' | 'out' | 'note'; text: string };

/**
 * Markdown ```replay block → a terminal that types itself out on scroll.
 *   $ command        typed character by character
 *   # note           shown dimmed, like a comment
 *   anything else    printed as output once the command above finishes
 * Copy copies only the commands. Static when reduced motion is preferred.
 */
function parse(source: string): Line[] {
  return source.split('\n').map((raw) => {
    if (raw.startsWith('$ ')) return { kind: 'cmd', text: raw.slice(2) };
    if (raw.startsWith('# ')) return { kind: 'note', text: raw };
    return { kind: 'out', text: raw };
  });
}

const TYPE_MS = 24;
const OUTPUT_MS = 90;

export default function TerminalReplay({ source, title }: { source: string; title?: string }) {
  const lines = useMemo(() => parse(source.replace(/\n$/, '')), [source]);
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const reduced = useReducedMotion();
  // Progress = how many whole lines are done, plus characters of the current command.
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [run, setRun] = useState(0);
  const [copied, setCopied] = useState(false);

  const done = reduced || line >= lines.length;

  useEffect(() => {
    if (!inView || done) return;
    const current = lines[line];
    if (current.kind === 'cmd' && chars < current.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), TYPE_MS);
      return () => clearTimeout(t);
    }
    const pause = current.kind === 'cmd' ? 380 : OUTPUT_MS;
    const t = setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, pause);
    return () => clearTimeout(t);
  }, [inView, done, line, chars, lines, run]);

  const replay = () => {
    setLine(0);
    setChars(0);
    setRun((r) => r + 1);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        lines.filter((l) => l.kind === 'cmd').map((l) => l.text).join('\n'),
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked; the commands are still selectable on screen.
    }
  };

  const shown = done ? lines : lines.slice(0, line + 1);

  return (
    <div ref={ref} className="terminal-card terminal-replay">
      <div className="terminal-card-bar">
        <div className="terminal-card-dots">
          <span className="terminal-dot terminal-dot-r" aria-hidden="true" />
          <span className="terminal-dot terminal-dot-y" aria-hidden="true" />
          <span className="terminal-dot terminal-dot-g" aria-hidden="true" />
          <span className="terminal-card-lang">{title ?? 'terminal'}</span>
        </div>
        <div className="cluster" style={{ ['--cluster-gap' as string]: '0.25rem' }}>
          {!reduced && (
            <button type="button" className="btn btn-ghost btn-sm terminal-copy-btn" onClick={replay} disabled={!done}>
              <FontAwesomeIcon icon={faRotateRight} className="fa-ico" />
              <span>Replay</span>
            </button>
          )}
          <button type="button" className="btn btn-ghost btn-sm terminal-copy-btn" onClick={copy} aria-label="Copy the commands">
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} className="fa-ico" />
            <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>
      {/* Screen readers get the full transcript at once, not the animation. */}
      <pre className="terminal-card-pre sr-only">{source}</pre>
      <pre className="terminal-card-pre" aria-hidden="true">
        <code>
          {shown.map((l, i) => {
            const typing = !done && i === line && l.kind === 'cmd';
            const text = typing ? l.text.slice(0, chars) : l.text;
            return (
              <span key={i} className={`replay-line replay-${l.kind}`}>
                {l.kind === 'cmd' && <span className="replay-prompt">$ </span>}
                {text}
                {typing && <span className="replay-caret" />}
                {'\n'}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
