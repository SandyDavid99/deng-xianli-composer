(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const saved = localStorage.getItem('dengxianli-theme');
  const theme = saved === 'dark' || saved === 'light' ? saved : 'light';
  root.dataset.theme = theme;
  const updateButton = () => {
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    button.innerHTML = dark ? '白天模式 <span>Day</span>' : '夜间模式 <span>Night</span>';
    button.setAttribute('aria-label', dark ? '切换白天模式' : '切换夜间模式');
    button.setAttribute('aria-pressed', String(dark));
  };
  updateButton();
  button?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('dengxianli-theme', root.dataset.theme);
    updateButton();
  });
})();
