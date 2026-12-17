(function () {
  var pending = null;
  var storageKeys = ['upskill-progress', 'upskill-session', 'upskill-calendar-todos', 'upskill-calendar-custom-todos', 'upskill-reminder-todos', 'upskill-reminders', 'upskill-deleted-reminders', 'upskill-criteria', 'curriculum_os'];
  if (document.body && document.body.dataset.page !== 'home') {
    var tools = document.createElement('div');
    tools.className = 'local-data-tools';
    tools.setAttribute('aria-label', 'Local data controls');
    tools.innerHTML = '<button type="button" class="local-export-btn" data-export-local aria-label="Export local data" title="Export local data"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v2h14v-2"/></svg><span>Export</span></button><button type="button" class="local-reset-btn" data-reset-local aria-label="Reset all local data" title="Reset all local data"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12m-9 0v11h6V7M9 4h6l1 3H8l1-3Zm-1 3h8"/></svg></button>';
    document.body.appendChild(tools);
    tools.querySelector('[data-export-local]').addEventListener('click', exportLocalData);
    tools.querySelector('[data-reset-local]').addEventListener('click', function () { openResetModal(); });
  }
  var modal = document.createElement('div');
  modal.id = 'global-confirm-modal';
  modal.hidden = true;
  modal.innerHTML = '<div class="confirm-backdrop" data-confirm-cancel></div><section class="confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-copy"><div class="confirm-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 3 2.8 20h18.4L12 3Zm0 5.2 1 1v4.6l-1 1-1-1V9.2l1-1ZM12 17a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 12 17Z"/></svg></div><div class="confirm-copy"><h2 id="confirm-title">Delete this item?</h2><p id="confirm-copy">This action changes only your local browser data. You can cancel now.</p><button type="button" class="confirm-export" data-export-local>Export a copy of local data first</button></div><div class="confirm-actions"><button type="button" class="confirm-cancel" data-confirm-cancel>Cancel</button><button type="button" class="confirm-accept" id="confirm-accept">Yes, delete</button></div></section>';
  document.body.appendChild(modal);
  modal.querySelector('[data-export-local]').addEventListener('click', exportLocalData);

  function close() { modal.hidden = true; pending = null; }
  function open(target) {
    pending = target;
    document.getElementById('confirm-title').textContent = 'Delete this item?';
    document.getElementById('confirm-copy').textContent = 'This action changes only your local browser data. You can cancel now.';
    document.getElementById('confirm-accept').textContent = 'Yes, delete';
    modal.hidden = false;
    document.getElementById('confirm-accept').focus();
  }
  function exportLocalData() {
    var data = {};
    storageKeys.forEach(function (key) { var value = localStorage.getItem(key); if (value !== null) data[key] = value; });
    var blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'upskill-with-ai-local-data.json';
    link.click();
    URL.revokeObjectURL(link.href);
  }
  function openResetModal() {
    pending = { resetAll: true };
    document.getElementById('confirm-title').textContent = 'Reset all local data?';
    document.getElementById('confirm-copy').textContent = 'This clears progress, reminders, notes, session settings, and cached curriculum state from this browser. Export a copy first if you may need it.';
    document.getElementById('confirm-accept').textContent = 'Yes, reset everything';
    modal.hidden = false;
    document.getElementById('confirm-accept').focus();
  }
  document.addEventListener('click', function (event) {
    var deleteButton = event.target.closest && event.target.closest('[aria-label^="Delete"], [data-confirm-delete]');
    if (deleteButton && !modal.contains(deleteButton)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      open(deleteButton);
    }
  }, true);
  modal.addEventListener('click', function (event) {
    if (event.target.closest('[data-confirm-cancel]')) return close();
    if (event.target.id !== 'confirm-accept') return;
    var target = pending;
    if (target && target.resetAll) {
      storageKeys.forEach(function (key) { localStorage.removeItem(key); });
      localStorage.setItem('upskill-data-reset', '1');
      window.location.reload();
      return;
    }
    if (target) {
      var deleteKey = target.getAttribute('data-delete-key');
      if (deleteKey) {
        var deleted = JSON.parse(localStorage.getItem('upskill-deleted-reminders') || '[]');
        if (deleted.indexOf(deleteKey) === -1) deleted.push(deleteKey);
        localStorage.setItem('upskill-deleted-reminders', JSON.stringify(deleted));
      }
      var scope = target.closest('article, .todo-item, [data-delete-scope]');
      if (scope) scope.remove();
      else target.setAttribute('disabled', 'true');
      document.dispatchEvent(new CustomEvent('local-delete-confirmed', { detail: { target: target } }));
    }
    document.getElementById('confirm-title').textContent = 'Delete this item?';
    document.getElementById('confirm-copy').textContent = 'This action changes only your local browser data. You can cancel now.';
    document.getElementById('confirm-accept').textContent = 'Yes, delete';
    close();
  });
  window.confirmAction = open;
}());
