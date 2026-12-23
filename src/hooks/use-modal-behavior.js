import { useEffect, useRef } from 'react';
import { getLenis } from '../utils/smooth-scroll';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'video[controls]',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

let scrollLockCount = 0;
let savedBodyOverflow = '';
let savedBodyPaddingRight = '';

function lockBodyScroll() {
  if (typeof document === 'undefined') return;
  if (scrollLockCount === 0) {
    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    savedBodyOverflow = body.style.overflow;
    savedBodyPaddingRight = body.style.paddingRight;
    body.style.overflow = 'hidden';
    getLenis()?.stop();
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }
  scrollLockCount += 1;
}

function unlockBodyScroll() {
  if (typeof document === 'undefined' || scrollLockCount === 0) return;
  scrollLockCount -= 1;
  if (scrollLockCount === 0) {
    document.body.style.overflow = savedBodyOverflow;
    document.body.style.paddingRight = savedBodyPaddingRight;
    getLenis()?.start();
  }
}

/**
 * Shared dialog behaviour for every overlay (menus, modals, lightboxes, video viewers):
 * - reference-counted body scroll lock (nested/consecutive dialogs never leave the page frozen)
 * - Escape to close (plus optional extra key handlers, e.g. arrow navigation)
 * - moves focus into the dialog, keeps Tab cycling inside it, and restores focus on close
 */
export function useModalBehavior(isOpen, onClose, { containerRef, onKeyDown, lockScroll = true } = {}) {
  const onCloseRef = useRef(onClose);
  const onKeyDownRef = useRef(onKeyDown);

  useEffect(() => {
    onCloseRef.current = onClose;
    onKeyDownRef.current = onKeyDown;
  });

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return undefined;

    const previouslyFocused = document.activeElement;
    if (lockScroll) lockBodyScroll();

    const focusFirst = () => {
      const container = containerRef?.current;
      if (!container) return;
      const target =
        container.querySelector('[data-autofocus]') ||
        container.querySelector(FOCUSABLE_SELECTOR) ||
        container;
      if (target === container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    };
    const focusTimer = window.setTimeout(focusFirst, 30);

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }

      onKeyDownRef.current?.(event);

      if (event.key === 'Tab') {
        const container = containerRef?.current;
        if (!container) return;
        const focusable = [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
          (el) => el.offsetParent !== null || el === document.activeElement,
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKey);
      if (lockScroll) unlockBodyScroll();
      if (previouslyFocused && typeof previouslyFocused.focus === 'function' && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, containerRef, lockScroll]);
}
