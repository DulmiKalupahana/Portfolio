import "@testing-library/jest-dom/vitest";

// jsdom does not provide IntersectionObserver / ResizeObserver,
// which framer-motion uses for viewport animations.
globalThis.IntersectionObserver = class IntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
