/* Initialise highlight.js for all code blocks.
   Runs after DOM is ready (this script is loaded with defer). */
hljs.configure({ ignoreUnescapedHTML: true });
document.querySelectorAll('pre code').forEach(function (el) {
  hljs.highlightElement(el);
});
