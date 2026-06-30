/* Auto-builds a ToC from h2 headings; wraps tables for mobile scroll. */
document.addEventListener('DOMContentLoaded', function () {
  /* Wrap every table in a scrollable container for narrow viewports */
  document.querySelectorAll('table').forEach(function (t) {
    var wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    t.parentNode.insertBefore(wrapper, t);
    wrapper.appendChild(t);
  });
  const headings = Array.from(document.querySelectorAll('h2'));
  // Skip the quiz "Recall check" heading from the ToC
  const content = headings.filter(h => !h.closest('.quiz'));
  if (content.length < 2) return;

  content.forEach(function (h, i) {
    if (!h.id) {
      h.id = h.textContent.trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || ('s' + i);
    }
  });

  var nav = document.createElement('nav');
  nav.id = 'toc';
  nav.setAttribute('aria-label', 'Table of contents');

  var label = document.createElement('p');
  label.className = 'toc-label';
  label.textContent = 'Contents';
  nav.appendChild(label);

  var ol = document.createElement('ol');
  content.forEach(function (h) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    ol.appendChild(li);
  });
  nav.appendChild(ol);

  // Insert before the first content h2
  content[0].parentNode.insertBefore(nav, content[0]);
});
