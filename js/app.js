// Active navigation — highlight current phase in sidebar
(function markActive() {
  const phase = document.body.dataset.phase;
  if (phase === undefined) return; // index page
  const link = document.querySelector(`.sidebar a[data-phase="${phase}"]`);
  if (link) link.classList.add('active');
})();

// Mobile sidebar toggle
(function mobileNav() {
  const toggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (!toggle || !sidebar) return;
  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('visible');
  });
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('visible');
    });
  }
})();

// Copy buttons on code blocks
(function addCopyButtons() {
  document.querySelectorAll('pre').forEach(pre => {
    const wrapper = document.createElement('div');
    wrapper.className = 'code-wrapper';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    wrapper.appendChild(btn);
    btn.addEventListener('click', () => {
      const text = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      });
    });
  });
})();

// localStorage progress tracking
(function trackProgress() {
  const KEY = 'ios-training-progress';
  const phase = document.body.dataset.phase;

  // On a phase page — mark it visited
  if (phase !== undefined) {
    const visited = JSON.parse(localStorage.getItem(KEY) || '[]');
    const n = parseInt(phase, 10);
    if (!visited.includes(n)) {
      visited.push(n);
      localStorage.setItem(KEY, JSON.stringify(visited));
    }
  }

  // On the index page — render checkmarks
  const items = document.querySelectorAll('.progress-item[data-phase]');
  if (items.length) {
    const visited = JSON.parse(localStorage.getItem(KEY) || '[]');
    items.forEach(item => {
      const n = parseInt(item.dataset.phase, 10);
      if (visited.includes(n)) item.classList.add('done');
    });
    // "Continue" link
    const continueLink = document.getElementById('continue-link');
    if (continueLink && visited.length) {
      const last = Math.max(...visited);
      const next = Math.min(last + 1, 7);
      const target = visited.includes(next) ? last : next;
      continueLink.href = `phases/phase${target}.html`;
      continueLink.style.display = 'inline-flex';
    }
  }
})();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
