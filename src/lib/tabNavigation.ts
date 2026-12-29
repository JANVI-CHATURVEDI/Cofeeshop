import type { KeyboardEvent } from 'react';

/** Move focus and activate the matching tab in a single-select tab list. */
export function navigateTabs(event: KeyboardEvent<HTMLDivElement>) {
  const list = event.currentTarget;
  const vertical = list.getAttribute('aria-orientation') === 'vertical';
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const current = tabs.findIndex(tab => tab === event.target);
  if (current === -1) return;

  let next: number;
  switch (event.key) {
    case 'Home': next = 0; break;
    case 'End': next = tabs.length - 1; break;
    case vertical ? 'ArrowUp' : 'ArrowLeft': next = (current + tabs.length - 1) % tabs.length; break;
    case vertical ? 'ArrowDown' : 'ArrowRight': next = (current + 1) % tabs.length; break;
    default: return;
  }

  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}
