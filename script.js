/**
 * script.js — Premium DevOps Portfolio
 * Terminal animation · Scroll reveal · Magnetic button
 */

/* ─────────────────────────────────────────
   TERMINAL ANIMATION
───────────────────────────────────────── */
const terminalSteps = [
  { revealId: 'out-whoami',   delay: 600  },
  { showId:   'cmd-role',     delay: 1100 },
  { revealId: 'out-role',     delay: 1400 },
  { showId:   'cmd-focus',    delay: 1900 },
  { revealId: 'out-focus',    delay: 2200 },
  { showId:   'cmd-learning', delay: 2700 },
  { revealId: 'out-learning', delay: 3000 },
];

function runTerminal() {
  terminalSteps.forEach(step => {
    setTimeout(() => {
      const id = step.revealId || step.showId;
      const el = document.getElementById(id);
      if (el) el.style.display = step.revealId ? 'block' : 'flex';
    }, step.delay);
  });

  // Move cursor to end after last step
  setTimeout(() => {
    const cursor = document.getElementById('termCursor');
    if (cursor) {
      const body = document.getElementById('terminalBody');
      if (body) body.appendChild(cursor);
    }
  }, 3200);
}

/* ─────────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
───────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger children in same parent
          const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────
   MAGNETIC BUTTON
───────────────────────────────────────── */
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.25;
      const dy = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ─────────────────────────────────────────
   TECH TAG HOVER GLOW
───────────────────────────────────────── */
function initTagHovers() {
  document.querySelectorAll('.sc-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      tag.style.boxShadow = '0 0 10px rgba(0,212,170,0.2)';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.boxShadow = '';
    });
  });
}

/* ─────────────────────────────────────────
   SIDEBAR ACTIVE SECTION HIGHLIGHT
   (highlights dot/year on timeline while scrolling)
───────────────────────────────────────── */
function initTimelineObserver() {
  const items = document.querySelectorAll('.tl-item');
  const dotObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        const dot = entry.target.querySelector('.tl-dot');
        if (!dot) return;
        if (entry.isIntersecting) {
          dot.style.background = 'var(--accent)';
          dot.style.boxShadow = '0 0 0 3px rgba(0,212,170,0.2)';
        } else {
          if (!dot.classList.contains('tl-dot-active')) {
            dot.style.background = '';
            dot.style.boxShadow = '';
          }
        }
      });
    },
    { threshold: 0.5 }
  );
  items.forEach(item => dotObserver.observe(item));
}

/* ─────────────────────────────────────────
   ACHIEVEMENT CARD SUBTLE GLOW ON HOVER
───────────────────────────────────────── */
function initCardGlow() {
  document.querySelectorAll('.ach-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,212,170,0.06) 0%, rgba(255,255,255,0.02) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  runTerminal();
  initReveal();
  initMagnetic();
  initTagHovers();
  initTimelineObserver();
  initCardGlow();
});
