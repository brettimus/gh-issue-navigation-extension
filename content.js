(() => {
  let buffer = '';
  let timeout = null;

  const BUFFER_TIMEOUT = 1000; // Reset buffer after 1 second of inactivity

  function isInputFocused() {
    const el = document.activeElement;
    if (!el) return false;
    const tag = el.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || el.isContentEditable;
  }

  function clearBuffer() {
    buffer = '';
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  }

  function resetTimeout() {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(clearBuffer, BUFFER_TIMEOUT);
  }

  function getPRLink(index) {
    const rows = document.querySelectorAll('.js-issue-row');
    if (index < 0 || index >= rows.length) return null;
    return rows[index].querySelector('.js-navigation-open');
  }

  function openPR(index, newTab) {
    const link = getPRLink(index);
    if (!link) return;

    if (newTab) {
      window.open(link.href, '_blank');
    } else {
      window.location.href = link.href;
    }
  }

  function focusPR(index) {
    const link = getPRLink(index);
    if (!link) return;
    link.focus();
  }

  document.addEventListener('keydown', (e) => {
    // Ignore if typing in an input
    if (isInputFocused()) return;

    // Ignore modifier keys alone
    if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') {
      return;
    }

    const key = e.key.toLowerCase();
    buffer += key;
    resetTimeout();

    // Check for pattern: oi + digit (1-9) - open PR
    const openMatch = buffer.match(/oi([1-9])$/);
    if (openMatch) {
      const index = parseInt(openMatch[1], 10) - 1;
      openPR(index, e.shiftKey);
      clearBuffer();
      e.preventDefault();
      return;
    }

    // Check for pattern: ii + digit (1-9) - focus PR title
    const focusMatch = buffer.match(/ii([1-9])$/);
    if (focusMatch) {
      const index = parseInt(focusMatch[1], 10) - 1;
      focusPR(index);
      clearBuffer();
      e.preventDefault();
      return;
    }

    // Keep buffer from growing too long
    if (buffer.length > 10) {
      buffer = buffer.slice(-3);
    }
  });
})();
