/* Lesson navigation menu — injects a sticky "jump to any lesson" picker. */
(function () {
  /* Apply saved theme preference before rendering (backup for no-inline-script envs) */
  try {
    var _t = localStorage.getItem('theme');
    if (_t) document.documentElement.setAttribute('data-theme', _t);
  } catch (e) {}

  var COURSE = [
    {
      label: 'Module 1 — Foundations',
      lessons: [
        [1,  '0001-what-is-a-hosting-integration.html', 'What is a hosting integration?'],
        [2,  '0002-selector-matrix.html',               'Selector matrix'],
        [3,  '0003-resource-model-basics.html',         'Resource model basics'],
        [4,  '0004-capability-interfaces.html',         'Capability interfaces'],
        [5,  '0005-lifecycle-events.html',              'Lifecycle events'],
        [6,  '0006-structured-values.html',             'Structured values'],
        [7,  '0007-endpoint-resolution.html',           'Endpoint resolution'],
        [8,  '0008-relationships-and-companions.html',  'Relationships and companions'],
        [9,  '0009-run-publish-deploy-modes.html',      'Run, publish, and deploy modes'],
        [10, '0010-container-backed-service.html',      'Container-backed service archetype'],
        [11, '0011-security-secrets-identity.html',     'Security, secrets, and identity'],
        [12, '0012-annotations-and-manifest.html',      'Annotations and manifest'],
      ]
    },
    {
      label: 'Module 2 — Archetypes',
      lessons: [
        [13, '0013-admin-and-tool-container.html',              'Admin and tool container archetype'],
        [14, '0014-setup-and-migration-helper.html',            'Setup and migration helper archetype'],
        [15, '0015-external-cloud-reference.html',              'External cloud reference archetype'],
        [16, '0016-sidecar-and-middleware.html',                'Sidecar and middleware archetype'],
        [17, '0017-tunnel-and-webhook-bridge.html',             'Tunnel and webhook bridge archetype'],
        [18, '0018-azure-provisioning.html',                    'Azure provisioning archetype'],
        [19, '0019-language-executable-app.html',               'Language executable app archetype'],
        [20, '0020-polyglot-exports.html',                      'Polyglot exports'],
        [21, '0021-dashboard-ux.html',                          'Dashboard UX'],
      ]
    },
    {
      label: 'Module 3 — Shipping',
      lessons: [
        [22, '0022-testing-and-readmes.html',                 'Testing and READMEs'],
        [23, '0023-cross-platform-tooling.html',              'Cross-platform tooling'],
        [24, '0024-generated-files-and-container-files.html', 'Generated files and container files'],
        [25, '0025-package-and-discoverability.html',         'Package and discoverability'],
        [26, '0026-compatibility-and-deprecation.html',       'Compatibility and deprecation'],
        [27, '0027-deployment-production-readiness.html',     'Deployment and production readiness'],
        [28, '0028-resource-model-invariants.html',           'Resource model invariants'],
      ]
    },
    {
      label: 'Module 2 — Archetypes (cont.)',
      lessons: [
        [29, '0029-archetype-controller-reconciler.html',       'Controller/reconciler archetype'],
        [30, '0030-archetype-secret-provider.html',             'Secret/credentials provider archetype'],
        [31, '0031-archetype-deployment-target-publisher.html', 'Deployment target/publisher archetype'],
        [32, '0032-archetype-overlay-configuration.html',       'Overlay/configuration object archetype'],
      ]
    }
  ];

  /* Find current page in the lesson list */
  var current = null;
  var currentFile = window.location.pathname.split('/').pop() || '';
  COURSE.forEach(function (mod) {
    mod.lessons.forEach(function (l) {
      if (l[1] === currentFile) current = l;
    });
  });

  /* Build summary label */
  var summaryText = current
    ? 'Lesson ' + current[0] + ' of 32 · ' + current[2]
    : (currentFile === 'index.html' ? 'Course index' : 'All lessons');

  /* Build the details element */
  var details = document.createElement('details');
  details.id = 'lesson-nav';

  var summary = document.createElement('summary');

  var labelSpan = document.createElement('span');
  labelSpan.className = 'lnav-label';
  labelSpan.textContent = summaryText;
  summary.appendChild(labelSpan);

  var themeBtn = document.createElement('button');
  themeBtn.className = 'theme-toggle';
  updateThemeBtn(themeBtn);
  themeBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.hasAttribute('data-theme') &&
       window.matchMedia('(prefers-color-scheme: dark)').matches);
    var next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    updateThemeBtn(themeBtn);
  });
  summary.appendChild(themeBtn);

  var hintSpan = document.createElement('span');
  hintSpan.className = 'lnav-hint';
  hintSpan.textContent = 'jump to lesson ▾';
  summary.appendChild(hintSpan);

  details.appendChild(summary);

  /* Build the panel */
  var panel = document.createElement('div');
  panel.className = 'lnav-panel';
  panel.setAttribute('role', 'navigation');
  panel.setAttribute('aria-label', 'All lessons');

  /* Index link */
  var indexItem = document.createElement('p');
  indexItem.className = 'lnav-index-link';
  var indexA = document.createElement('a');
  indexA.href = 'index.html';
  indexA.textContent = '← Course index';
  if (currentFile === 'index.html') {
    indexA.setAttribute('aria-current', 'page');
    indexA.className = 'lnav-current';
  }
  indexItem.appendChild(indexA);
  panel.appendChild(indexItem);

  COURSE.forEach(function (mod) {
    var groupLabel = document.createElement('p');
    groupLabel.className = 'lnav-module';
    groupLabel.textContent = mod.label;
    panel.appendChild(groupLabel);

    var ul = document.createElement('ul');
    ul.className = 'lnav-list';
    mod.lessons.forEach(function (l) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = l[1];
      a.innerHTML = '<span class="lnav-num">' + String(l[0]).padStart(2, '0') +
                    '</span><span class="lnav-title">' + escHtml(l[2]) + '</span>';
      if (current && l[1] === current[1]) {
        a.setAttribute('aria-current', 'page');
        a.className = 'lnav-current';
      }
      li.appendChild(a);
      ul.appendChild(li);
    });
    panel.appendChild(ul);
  });

  details.appendChild(panel);

  /* Inject at the very top of <body> */
  document.body.insertBefore(details, document.body.firstChild);

  /* Scroll current lesson into view when panel opens */
  details.addEventListener('toggle', function () {
    if (!details.open) return;
    var cur = panel.querySelector('.lnav-current');
    if (cur) cur.scrollIntoView({ block: 'nearest' });
  });

  /* Close on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && details.open) details.open = false;
  });

  /* Close when clicking outside */
  document.addEventListener('click', function (e) {
    if (details.open && !details.contains(e.target)) details.open = false;
  }, true);

  /* Close after navigating (graceful for same-tab clicks) */
  panel.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { details.open = false; });
  });

  function updateThemeBtn(btn) {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.hasAttribute('data-theme') &&
       window.matchMedia('(prefers-color-scheme: dark)').matches);
    btn.textContent = isDark ? '☀' : '☾';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = btn.getAttribute('aria-label');
  }

  function escHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
})();
