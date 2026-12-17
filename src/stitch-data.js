(function () {
  var progressKey = 'upskill-progress';
  var done = new Set(JSON.parse(localStorage.getItem(progressKey) || '[]'));
  var esc = function (value) { return String(value).replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]; }); };
  var idOf = function (item) { return item.module + '|' + item.title; };

  fetch('data/curriculum.json').then(function (response) { return response.json(); }).then(function (phases) {
    var current = phases.map(function (phase) {
      var complete = phase.items.filter(function (item) { return done.has(idOf(item)); }).length;
      return {
        num: phase.id,
        status: complete === phase.items.length ? 'Complete' : (complete ? 'In progress' : 'Not started'),
        span: 'Roadmap source',
        title: phase.title,
        desc: phase.items[0] && phase.items[0].details[0] ? phase.items[0].details[0].replace(/^\*[^*]+\*:?\s*/, '') : 'Curriculum phase from the repository roadmap.',
        tags: phase.items.slice(0, 4).map(function (item) { return item.tag; }),
        pct: phase.items.length ? Math.round(complete / phase.items.length * 100) : 0,
        frac: complete + ' / ' + phase.items.length + ' items',
        split: phase.items.filter(function (item) { return item.tag === 'Primary'; }).length + ' Primary · ' + phase.items.filter(function (item) { return item.tag === 'Optional'; }).length + ' Optional',
        prereq: 'See the roadmap order',
        gate: phase.items.map(function (item) { return item.details.find(function (detail) { return /Done Criteria/i.test(detail); }); }).filter(Boolean)[0] || 'See module details',
        modules: phase.items.map(function (item) {
          return { title: item.module + ': ' + item.title, desc: item.details[0] || 'See the roadmap item for details.', status: done.has(idOf(item)) ? 'Complete' : 'Not started', track: item.tag, crit: item.details.find(function (detail) { return /Done Criteria|Mini-Build/i.test(detail); }) || 'Evidence is defined in the roadmap.' };
        })
      };
    });
    window.PHASES_DATA = current;
    document.querySelectorAll('.phase-pill').forEach(function (pill, index) {
      var phase = current[index];
      if (!phase) return;
      var title = pill.querySelector('h3, h4');
      if (title) title.textContent = 'Phase ' + phase.num + ': ' + phase.title;
      pill.querySelectorAll('span').forEach(function (span) {
        if (/Nov|Dec|Jan|Completed|Queued|In Progress|est\.|Modules/.test(span.textContent)) span.textContent = phase.status;
      });
    });
    if (typeof selectPhase === 'function' && document.getElementById('phase-title')) selectPhase(0, document.querySelector('.phase-pill'));
    var count = phases.reduce(function (total, phase) { return total + phase.items.length; }, 0);
    var completed = phases.reduce(function (total, phase) { return total + phase.items.filter(function (item) { return done.has(idOf(item)); }).length; }, 0);
    document.querySelectorAll('[data-curriculum-total]').forEach(function (node) { node.textContent = count; });
    document.querySelectorAll('[data-curriculum-complete]').forEach(function (node) { node.textContent = completed; });
    var currentPhase = current.find(function (phase) { return phase.status !== 'Complete'; }) || current[current.length - 1];
    var firstOpen = currentPhase && currentPhase.modules[0];
    var statPct = document.getElementById('stat-pct');
    var statModules = document.getElementById('stat-modules');
    var statPhase = document.getElementById('stat-phase');
    var statSub = document.getElementById('stat-sub');
    var statRem = document.getElementById('stat-rem');
    if (statPct) statPct.textContent = Math.round(completed / count * 100) + '%';
    if (statModules) statModules.textContent = completed + ' / ' + count + ' items';
    if (statPhase) statPhase.textContent = currentPhase ? currentPhase.num + ' · ' + currentPhase.title : 'Roadmap';
    if (statSub) statSub.textContent = firstOpen ? firstOpen.title : 'All roadmap items complete';
    if (statRem) statRem.textContent = 'No reminder scheduled';
    current.forEach(function (phase) {
      var fraction = document.getElementById('p' + phase.num + '-frac');
      var bar = document.getElementById('p' + phase.num + '-bar');
      var complete = phase.modules.filter(function (module) { return module.status === 'Complete'; }).length;
      if (fraction) fraction.textContent = complete + '/' + phase.modules.length;
      if (bar) bar.style.width = phase.pct + '%';
    });
    var deletedReminders = new Set(JSON.parse(localStorage.getItem('upskill-deleted-reminders') || '[]'));
    // New browsers stay empty: the roadmap is the only default content.
    // Local tasks/reminders appear only after the user creates them explicitly.
    var customTasks = JSON.parse(localStorage.getItem('upskill-calendar-custom-todos') || '[]');
    var activeItems = customTasks.map(function (task) { return { module: 'Local task', title: task.title, details: ['User-created local task'], tag: 'Local' }; });
    var todoList = document.getElementById('daily-todo-list');
    if (todoList && activeItems.length) {
      todoList.innerHTML = activeItems.map(function (item) { return '<div class="todo-item group flex items-start gap-2 p-1.5 rounded-md bg-surface border border-outline-variant" data-roadmap-id="' + esc(idOf(item)) + '"><button type="button" class="todo-check circle-check mt-0.5 shrink-0" aria-label="Mark task as done"><span class="circle-check-icon material-symbols-outlined">check</span></button><div class="flex-1 min-w-0"><span class="todo-text font-body text-body-md text-on-surface">' + esc(item.module + ': ' + item.title) + '</span><div class="flex flex-wrap items-center gap-1.5"><span class="font-mono text-label-sm text-on-surface-variant">Roadmap item</span></div></div></div>'; }).join('');
      todoList.querySelectorAll('[data-roadmap-id] .todo-check').forEach(function (button) {
        button.addEventListener('click', function () {
          var row = button.closest('[data-roadmap-id]');
          var key = row && row.getAttribute('data-roadmap-id');
          if (!key) return;
          done.add(key);
          localStorage.setItem(progressKey, JSON.stringify(Array.from(done)));
          window.location.reload();
        });
      });
    } else if (todoList) {
      todoList.innerHTML = '<p class="empty-state font-body text-body-md text-on-surface-variant">No local tasks yet. Add one below or open a curriculum item.</p>';
    }
    var drawerTodoList = document.getElementById('drawer-todo-list');
    if (drawerTodoList && activeItems.length) {
      drawerTodoList.innerHTML = activeItems.map(function (item) { return '<button type="button" class="drawer-todo-item group text-left flex items-start gap-2 p-2 rounded-md bg-surface border border-outline-variant hover:bg-surface-container transition-colors" data-roadmap-id="' + esc(idOf(item)) + '"><span class="todo-check circle-check mt-0.5 shrink-0" aria-hidden="true"><span class="circle-check-icon material-symbols-outlined">check</span></span><span class="todo-text font-body text-body-md text-on-surface" data-design-text-token="body-md">' + esc(item.module + ': ' + item.title) + '</span></button>'; }).join('');
      drawerTodoList.querySelectorAll('[data-roadmap-id]').forEach(function (button) {
        button.addEventListener('click', function () {
          var key = button.getAttribute('data-roadmap-id');
          if (!key) return;
          done.add(key);
          localStorage.setItem(progressKey, JSON.stringify(Array.from(done)));
          window.location.reload();
        });
      });
      var drawerCount = document.getElementById('drawer-todo-count');
      if (drawerCount) drawerCount.textContent = '0/' + activeItems.length + ' open';
    } else if (drawerTodoList) {
      drawerTodoList.innerHTML = '<p class="font-body text-body-md text-on-surface-variant">No local reminders or tasks yet.</p>';
      var emptyCount = document.getElementById('drawer-todo-count');
      if (emptyCount) emptyCount.textContent = '0 open';
    }
    var reminderList = document.getElementById('reminders-list');
    if (reminderList && activeItems.length) reminderList.innerHTML = activeItems.filter(function (item) { return !deletedReminders.has(idOf(item)); }).slice(0, 4).map(function (item) { return '<article class="rounded-lg bg-surface-container-low p-3 border border-outline-variant flex flex-col gap-1.5"><header class="flex items-start justify-between gap-2"><h2 class="font-title text-title-md text-on-surface">' + esc(item.module + ': ' + item.title) + '</h2><button type="button" data-delete-key="' + esc(idOf(item)) + '" aria-label="Delete reminder" class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface border border-outline-variant text-on-surface-variant hover:text-on-error-container"><span class="material-symbols-outlined text-[14px]" aria-hidden="true">delete</span></button></header><p class="font-body text-body-md text-on-surface-variant">' + esc((item.details[0] || 'See the roadmap item for details.').replace(/^\*[^*]+\*:?\s*/, '')) + '</p><span class="font-mono text-label-sm text-on-surface-variant">Roadmap item</span></article>'; }).join('');
    else if (reminderList) reminderList.innerHTML = '<p class="font-body text-body-md text-on-surface-variant">No local reminders yet. Create one to see it here.</p>';
    if (document.getElementById('active-chapter-title') && firstOpen) {
      document.getElementById('active-chapter-num').textContent = firstOpen.title.split(':')[0];
      document.getElementById('active-chapter-title').textContent = firstOpen.title.split(':').slice(1).join(':').trim();
      document.getElementById('active-chapter-status').textContent = firstOpen.status;
    }
    renderLanding(phases, current, completed, count);
    document.querySelectorAll('body *').forEach(function (node) {
      if (node.children.length || !node.textContent) return;
      node.textContent = node.textContent
        .replace(/Nov \d{2} → \w+ \d{2},? \d{4} ·?[^\n]*/g, 'Roadmap source')
        .replace(/Dec \d{1,2}(?: · [^\n]+)?/g, 'Roadmap source')
        .replace(/Jan \d{1,2},? \d{4}/g, 'Roadmap source')
        .replace(/\d+h est\.?/g, 'Roadmap source');
    });
  }).catch(function () {
    // Never leave Stitch sample rows visible when local curriculum data is unavailable.
    var empty = '<p class="empty-state font-body text-body-md text-on-surface-variant">No local data yet.</p>';
    ['daily-todo-list', 'drawer-todo-list', 'reminders-list'].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.innerHTML = empty;
    });
  });

  function renderLanding(phases, current, completed, total) {
    if (document.body.dataset.page !== 'home') return;
    var flow = document.getElementById('extended-brag-flow');
    if (!flow) return;
    var primary = phases.reduce(function (sum, phase) { return sum + phase.items.filter(function (item) { return item.tag === 'Primary'; }).length; }, 0);
    var optional = total - primary;
    var phaseCards = phases.map(function (phase, index) {
      var complete = phase.items.filter(function (item) { return done.has(idOf(item)); }).length;
      return '<a href="phases.html#phase-' + phase.id + '" class="rounded-xl bg-surface-container-low/90 border border-outline-variant p-4 flex flex-col gap-2 hover:bg-surface transition-colors">' +
        '<span class="font-mono text-label-sm text-on-surface-variant">Phase ' + phase.id + '</span>' +
        '<h3 class="font-headline text-title-md text-on-surface">' + esc(phase.title) + '</h3>' +
        '<span class="font-mono text-label-sm text-on-surface-variant">' + complete + '/' + phase.items.length + ' complete</span>' +
        '<div class="w-full h-1 rounded-full bg-surface-container-high overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:' + (phase.items.length ? complete / phase.items.length * 100 : 0) + '%"></div></div>' +
      '</a>';
    }).join('');
    flow.innerHTML =
      '<nav id="chapter-sticky-nav" aria-label="Page chapters" class="sticky top-3 z-30 w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-full bg-surface/92 backdrop-blur-xl border border-outline-variant shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_10px_28px_rgba(20,21,24,0.08)]"><span class="font-mono text-label-sm text-on-surface-variant">Curriculum overview</span><button id="toggle-extended-flow-btn" type="button" onclick="toggleExtendedFlow(false)" aria-expanded="true" aria-controls="extended-brag-flow" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-sm transition-colors"><span class="material-symbols-outlined text-[15px]" aria-hidden="true">close_fullscreen</span><span>Minimal View</span></button></nav>' +
      '<section class="chapter-section rounded-2xl bg-surface/86 backdrop-blur-xl border border-surface p-5 md:p-7 flex flex-col gap-5">' +
        '<div class="max-w-3xl flex flex-col gap-4"><span class="font-mono text-label-sm text-on-surface-variant">upskill with AI</span><h1 class="font-display text-display-lg-mobile md:text-display-lg text-on-surface">Learn the work. Build the proof.</h1><p class="font-body text-body-lg text-on-surface-variant">An in-depth, build-first curriculum for turning AI foundations into working systems you can explain, evaluate, and ship.</p><div class="flex flex-wrap gap-2"><a href="phases.html" class="px-3 py-2 rounded-full bg-primary text-on-primary font-mono text-label-sm">Browse the curriculum</a><a href="workspace.html" class="px-3 py-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-mono text-label-sm">Open local workspace</a></div></div>' +
      '</section>' +
      '<section class="chapter-section rounded-2xl bg-surface/86 backdrop-blur-xl border border-surface p-5 md:p-7 flex flex-col gap-5">' +
        '<div><span class="font-mono text-label-sm text-on-surface-variant">The workflow</span><h2 class="font-headline text-headline-lg text-on-surface mt-2">One module at a time</h2></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-4 gap-2.5">' +
          '<article class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><span class="font-mono text-label-sm text-on-surface-variant">01</span><h3 class="font-title text-title-md text-on-surface mt-3">Choose</h3><p class="font-body text-body-md text-on-surface-variant">Use the roadmap to choose a primary item or a role-specific extension.</p></article>' +
          '<article class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><span class="font-mono text-label-sm text-on-surface-variant">02</span><h3 class="font-title text-title-md text-on-surface mt-3">Build</h3><p class="font-body text-body-md text-on-surface-variant">Complete the mini-build described by the module.</p></article>' +
          '<article class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><span class="font-mono text-label-sm text-on-surface-variant">03</span><h3 class="font-title text-title-md text-on-surface mt-3">Record</h3><p class="font-body text-body-md text-on-surface-variant">Keep code in build, results in eval, and takeaways in notes.</p></article>' +
          '<article class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><span class="font-mono text-label-sm text-on-surface-variant">04</span><h3 class="font-title text-title-md text-on-surface mt-3">Review</h3><p class="font-body text-body-md text-on-surface-variant">Mark local progress and return to the next open item.</p></article>' +
        '</div>' +
      '</section>' +
      '<section class="chapter-section rounded-2xl bg-surface/86 backdrop-blur-xl border border-surface p-5 md:p-7 flex flex-col gap-5">' +
        '<div class="flex flex-wrap items-end justify-between gap-3"><div><span class="font-mono text-label-sm text-on-surface-variant">Current structure</span><h2 class="font-headline text-headline-lg text-on-surface mt-2">The curriculum in view</h2></div><span class="font-mono text-label-sm text-on-surface-variant">' + phases.length + ' phases · ' + total + ' items</span></div>' +
        '<div class="grid grid-cols-2 md:grid-cols-4 gap-2.5"><div class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><strong class="font-mono text-mono-lg text-on-surface">' + phases.length + '</strong><p class="font-body text-body-md text-on-surface-variant">phases</p></div><div class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><strong class="font-mono text-mono-lg text-on-surface">' + total + '</strong><p class="font-body text-body-md text-on-surface-variant">roadmap items</p></div><div class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><strong class="font-mono text-mono-lg text-on-surface">' + primary + '</strong><p class="font-body text-body-md text-on-surface-variant">primary items</p></div><div class="rounded-lg bg-surface-container-low p-4 border border-outline-variant"><strong class="font-mono text-mono-lg text-on-surface">' + optional + '</strong><p class="font-body text-body-md text-on-surface-variant">optional items</p></div></div>' +
      '</section>' +
      '<section class="chapter-section rounded-2xl bg-surface/86 backdrop-blur-xl border border-surface p-5 md:p-7 flex flex-col gap-5">' +
        '<div class="flex flex-wrap items-end justify-between gap-3"><div><span class="font-mono text-label-sm text-on-surface-variant">Progress</span><h2 class="font-headline text-headline-lg text-on-surface mt-2">What is marked locally</h2></div><span class="font-mono text-label-sm text-on-surface-variant">' + completed + '/' + total + ' complete</span></div>' +
        '<div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:' + (total ? completed / total * 100 : 0) + '%"></div></div><p class="font-body text-body-md text-on-surface-variant">This progress lives in this browser. It is not committed to Git and is not shared with the hosted repository.</p>' +
      '</section>' +
      '<section class="chapter-section rounded-2xl bg-surface/86 backdrop-blur-xl border border-surface p-5 md:p-7 flex flex-col gap-5">' +
        '<div class="flex items-end justify-between gap-3"><div><span class="font-mono text-label-sm text-on-surface-variant">Phase map</span><h2 class="font-headline text-headline-lg text-on-surface mt-2">Follow the full path</h2></div><a href="phases.html" class="font-mono text-label-sm text-on-surface-variant hover:text-on-surface">Open phases</a></div><div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' + phaseCards + '</div>' +
      '</section>';
    document.querySelectorAll('body *').forEach(function (node) {
      if (node.children.length || !node.textContent) return;
      if (node.textContent.indexOf('Curriculum OS') >= 0) node.textContent = node.textContent.replace(/Curriculum OS/g, 'upskill with AI');
    });
  }
})();
