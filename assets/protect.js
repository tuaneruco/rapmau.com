(function () {
  function isEditableTarget(el) {
    if (!el) return false;
    const tag = (el.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  document.addEventListener('contextmenu', function (e) {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('selectstart', function (e) {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('copy', function (e) {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('cut', function (e) {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragstart', function (e) {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('keydown', function (e) {
    const key = (e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;

    if (e.key === 'F12') {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && e.altKey && (key === 'i' || key === 'j' || key === 'u' || key === 'c')) {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && (key === 'u' || key === 's')) {
      e.preventDefault();
      return false;
    }
    if (ctrlOrMeta && key === 'c' && !isEditableTarget(e.target)) {
      e.preventDefault();
      return false;
    }
  });
})();
