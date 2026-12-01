'use client';

import { useEffect, useState } from 'react';
import { renderInline } from '../../lib/inline';
import { useInView, useReducedMotion } from './useInView';

type Step = { label: string; detail: string };

/**
 * Markdown ```flow block → an animated chain. One step per line:
 *   Label | what happens at this step
 * Steps reveal in order when the block scrolls into view, then a pulse keeps
 * walking the chain so the reader sees the request move. Static when the
 * reader prefers reduced motion.
 */
export function parseFlow(source: string): Step[] {
  return source
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split('|');
      return { label: label.trim(), detail: rest.join('|').trim() };
    });
}

export default function FlowSteps({ source }: { source: string }) {
  const steps = parseFlow(source);
  const [ref, inView] = useInView<HTMLOListElement>();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [active, setActive] = useState(-1);

  // Reveal one step at a time, then keep a single "active" pulse cycling.
  useEffect(() => {
    if (!inView || reduced) return;
    if (shown < steps.length) {
      const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 150 : 420);
      return () => clearTimeout(t);
    }
    const t = setInterval(() => setActive((i) => (i + 1) % steps.length), 1500);
    return () => clearInterval(t);
  }, [inView, reduced, shown, steps.length]);

  const visible = reduced ? steps.length : shown;

  return (
    <ol ref={ref} className="flow-steps" aria-label="Step-by-step flow">
      {steps.map((step, i) => (
        <li
          key={i}
          className="flow-step"
          data-shown={i < visible}
          data-active={!reduced && i === active}
          style={{ ['--i' as string]: i }}
        >
          <span className="flow-index" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="flow-text">
            <strong className="flow-label">{renderInline(step.label)}</strong>
            {step.detail && <span className="flow-detail">{renderInline(step.detail)}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
