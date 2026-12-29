'use client';

import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { MotionConfig, motion, type Variants } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

const wordVariants: Variants = {
  hidden: { opacity: 0, y: '0.45em' },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/**
 * Splits text children into words and wraps each in an animated span, while
 * keeping nested elements (colored spans, <strong>, <br />) and their styles.
 */
function splitWords(node: ReactNode, keyPrefix = 'w'): ReactNode {
  return Children.map(node, (child, i) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return String(child)
        .split(/(\s+)/)
        .map((part, j) =>
          part === '' ? null : /^\s+$/.test(part) ? (
            part
          ) : (
            <motion.span
              key={`${keyPrefix}-${i}-${j}`}
              variants={wordVariants}
              style={{ display: 'inline-block', willChange: 'transform, opacity' }}
            >
              {part}
            </motion.span>
          )
        );
    }
    if (isValidElement(child)) {
      const el = child as ReactElement<{ children?: ReactNode }>;
      if (el.props.children == null) return el;
      return cloneElement(el, undefined, splitWords(el.props.children, `${keyPrefix}-${i}`));
    }
    return child;
  });
}

interface AnimatedWordsProps {
  children: ReactNode;
  /** Seconds to wait before the first word moves. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
}

/**
 * Place inside a heading: each word rises into place, one after another,
 * when the heading scrolls into view. Plays once.
 */
export function AnimatedWords({ children, delay = 0, stagger = 0.07 }: AnimatedWordsProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {splitWords(children)}
      </motion.span>
    </MotionConfig>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** Fades a block up into place when it scrolls into view. Plays once. */
export function Reveal({ children, delay = 0, className, style }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
