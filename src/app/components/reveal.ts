export const ease = [0.16, 1, 0.3, 1] as const;

/** Shared entrance for content that scrolls into view. */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, delay, ease },
});
