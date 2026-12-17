(function () {
  var pending = null;
  var modal = document.createElement('div');
  modal.id = 'global-confirm-modal';
  modal.hidden = true;
  modal.innerHTML = '<div class="confirm-backdrop" data-confirm-cancel></div><section class="confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-copy"><div class="confirm-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 3 2.8 20h18.4L12 3Zm0 5.2 1 1v4.6l-1 1-1-1V9.2l1-1ZM12 17a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 12 17Z"/></svg></div><div class="confirm-copy"><h2 id="confirm-title">Delete this item?</h2><p id="confirm-copy">This action changes only your local browser data. You can cancel now.</p></div><div class="confirm-actions"><button type="button" class="confirm-cancel" data-confirm-cancel>Cancel</button><button type="button" class="confirm-accept" id="confirm-accept">Yes, delete</button></div></section>';
  document.body.appendChild(modal);

  function close() { modal.hidden = true; pending = null; }
  function open(target) {
    pending = target;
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
    if (target) {
      var scope = target.closest('article, .todo-item, [data-delete-scope]');
      if (scope) scope.remove();
      else target.setAttribute('disabled', 'true');
      document.dispatchEvent(new CustomEvent('local-delete-confirmed', { detail: { target: target } }));
    }
    close();
  });
  window.confirmAction = open;
}());
