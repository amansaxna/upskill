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
    if (statRem) statRem.textContent = firstOpen ? firstOpen.title : 'No open item';
    current.forEach(function (phase) {
      var fraction = document.getElementById('p' + phase.num + '-frac');
      var bar = document.getElementById('p' + phase.num + '-bar');
      var complete = phase.modules.filter(function (module) { return module.status === 'Complete'; }).length;
      if (fraction) fraction.textContent = complete + '/' + phase.modules.length;
      if (bar) bar.style.width = phase.pct + '%';
    });
    var activeItems = phases.flatMap(function (phase) { return phase.items; }).filter(function (item) { return !done.has(idOf(item)); }).slice(0, 8);
    var todoList = document.getElementById('daily-todo-list');
    if (todoList && activeItems.length) todoList.innerHTML = activeItems.map(function (item) { return '<div class="todo-item group flex items-start gap-2 p-1.5 rounded-md bg-surface border border-outline-variant"><button type="button" class="todo-check circle-check mt-0.5 shrink-0" aria-label="Mark task as done"><span class="circle-check-icon material-symbols-outlined">check</span></button><div class="flex-1 min-w-0"><span class="todo-text font-body text-body-md text-on-surface">' + esc(item.module + ': ' + item.title) + '</span><div class="flex flex-wrap items-center gap-1.5"><span class="font-mono text-label-sm text-on-surface-variant">Roadmap item</span></div></div></div>'; }).join('');
    var reminderList = document.getElementById('reminders-list');
    if (reminderList && activeItems.length) reminderList.innerHTML = activeItems.slice(0, 4).map(function (item) { return '<article class="rounded-lg bg-surface-container-low p-3 border border-outline-variant flex flex-col gap-1.5"><header class="flex items-start justify-between gap-2"><h2 class="font-title text-title-md text-on-surface">' + esc(item.module + ': ' + item.title) + '</h2><span class="px-2 py-0.5 rounded-full bg-tertiary-container text-on-tertiary-container font-mono text-label-sm">' + esc(item.tag) + '</span></header><p class="font-body text-body-md text-on-surface-variant">' + esc((item.details[0] || 'See the roadmap item for details.').replace(/^\*[^*]+\*:?\s*/, '')) + '</p><span class="font-mono text-label-sm text-on-surface-variant">Roadmap item</span></article>'; }).join('');
    if (document.getElementById('active-chapter-title') && firstOpen) {
      document.getElementById('active-chapter-num').textContent = firstOpen.title.split(':')[0];
      document.getElementById('active-chapter-title').textContent = firstOpen.title.split(':').slice(1).join(':').trim();
      document.getElementById('active-chapter-status').textContent = firstOpen.status;
    }
    document.querySelectorAll('body *').forEach(function (node) {
      if (node.children.length || !node.textContent) return;
      node.textContent = node.textContent
        .replace(/Nov \d{2} → \w+ \d{2},? \d{4} ·?[^\n]*/g, 'Roadmap source')
        .replace(/Dec \d{1,2}(?: · [^\n]+)?/g, 'Roadmap source')
        .replace(/Jan \d{1,2},? \d{4}/g, 'Roadmap source')
        .replace(/\d+h est\.?/g, 'Roadmap source');
    });
  }).catch(function () {});
})();
