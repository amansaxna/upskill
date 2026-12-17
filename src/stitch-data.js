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
    if (typeof selectPhase === 'function' && document.getElementById('phase-title')) selectPhase(0, document.querySelector('.phase-pill'));
    var count = phases.reduce(function (total, phase) { return total + phase.items.length; }, 0);
    var completed = phases.reduce(function (total, phase) { return total + phase.items.filter(function (item) { return done.has(idOf(item)); }).length; }, 0);
    document.querySelectorAll('[data-curriculum-total]').forEach(function (node) { node.textContent = count; });
    document.querySelectorAll('[data-curriculum-complete]').forEach(function (node) { node.textContent = completed; });
  }).catch(function () {});
})();
