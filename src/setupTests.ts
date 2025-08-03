import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true
});

// Mock window.open
Object.defineProperty(window, 'open', {
  value: vi.fn(),
  writable: true
});

// Mock alert
Object.defineProperty(window, 'alert', {
  value: vi.fn(),
  writable: true
});

// Mock scrollIntoView for JSDOM
Element.prototype.scrollIntoView = vi.fn();

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  root: Element | null = null;
  rootMargin: string = '';
  thresholds: ReadonlyArray<number> = [];
  constructor() {}
  observe(): void {}
  disconnect(): void {}
  unobserve(): void {}
  takeRecords(): IntersectionObserverEntry[] { return []; }
};

// Mock getElementById for booking calendar
const originalGetElementById = document.getElementById;
document.getElementById = vi.fn((id: string) => {
  if (id === 'booking-calendar') {
    return {
      scrollIntoView: vi.fn()
    } as any;
  }
  return originalGetElementById.call(document, id);
});