/**
 * script.js — Single-page portfolio interactions
 * Handles: typed text animation, project modal
 */

/* ─── Project data ─── */
const PROJECTS = [
  {
    num: '01',
    icon: '⎈',
    title: 'JupyterHub on Kubernetes',
    desc: 'Deployed a multi-user JupyterHub environment on a Kubernetes cluster using Helm charts and persistent volume claims. Configured RBAC, namespace isolation, and horizontal pod autoscaling to support multiple data science teams without resource contention.',
    tags: ['Kubernetes', 'Helm', 'Docker', 'RBAC', 'PVC', 'Autoscaling']
  },
  {
    num: '02',
    icon: '📓',
    title: 'R-Journal Android App',
    desc: 'Vibe-coded Android app for journalling — a personal tool to track habits, special dates, and tasks. Includes a password generator, home screen widgets for quotes, habit streaks, and quick task views.',
    tags: ['Android', 'Kotlin', 'Room DB', 'Jetpack Compose']
  },
  {
    num: '03',
    icon: '🔒',
    title: 'WireGuard VPN with Docker',
    desc: 'Set up a secure, self-hosted VPN using WireGuard inside Docker containers. Automated peer key generation and configuration via shell scripts. Deployed on cloud VMs with firewall rules managed through Ansible playbooks.',
    tags: ['WireGuard', 'Docker', 'Ansible', 'Networking', 'Shell', 'VPN']
  },
  {
    num: '04',
    icon: '📊',
    title: 'Grafana Monitoring Dashboard',
    desc: 'Designed a comprehensive monitoring stack using Grafana and Prometheus to track infrastructure metrics, pod health, and application SLOs. Integrated PagerDuty for on-call escalation and configured alert rules for critical thresholds.',
    tags: ['Grafana', 'Prometheus', 'PagerDuty', 'Alerting', 'Observability']
  },
  {
    num: '05',
    icon: '⚙️',
    title: 'CI/CD Pipeline Overhaul',
    desc: 'Re-architected legacy deployment pipelines into declarative Jenkins pipelines with parallel stages, automated rollback, and Slack notifications. Reduced deployment time by 60% and eliminated manual release steps.',
    tags: ['Jenkins', 'CI/CD', 'Groovy', 'Python', 'Slack', 'Docker']
  },
  {
    num: '06',
    icon: '🤖',
    title: 'Ansible Server Automation',
    desc: 'Wrote modular Ansible roles to provision, harden, and configure over 100 RHEL/Ubuntu nodes. Covered package management, user access, SSH hardening, firewall rules, and monitoring agent installation — all idempotent and version-controlled.',
    tags: ['Ansible', 'RHEL', 'Ubuntu', 'Bash', 'Security Hardening']
  }
];

/* ─── Typed text animation ─── */
const phrases = [
  'DevOps Engineer',
  'Kubernetes Specialist',
  'Automation Enthusiast',
  'CI/CD Pipeline Builder',
  'Cloud Infrastructure Pro'
];

const typedEl = document.getElementById('typedText');
let pi = 0, ci = 0, deleting = false;

function typeLoop() {
  const word = phrases[pi];
  typedEl.textContent = deleting ? word.slice(0, ci - 1) : word.slice(0, ci + 1);
  deleting ? ci-- : ci++;

  if (!deleting && ci === word.length) {
    setTimeout(() => { deleting = true; typeLoop(); }, 1800);
    return;
  }
  if (deleting && ci === 0) {
    deleting = false;
    pi = (pi + 1) % phrases.length;
  }
  setTimeout(typeLoop, deleting ? 55 : 85);
}
setTimeout(typeLoop, 600);

/* ─── Project Modal ─── */
const modalBg      = document.getElementById('modalBg');
const modalClose   = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

function openModal(id) {
  const p = PROJECTS[id];
  if (!p) return;

  modalContent.innerHTML = `
    <p class="modal-num">${p.num}</p>
    <div class="modal-icon">${p.icon}</div>
    <h2 class="modal-title">${p.title}</h2>
    <p class="modal-desc">${p.desc}</p>
    <div class="modal-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
  `;
  modalBg.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBg.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('click', () => openModal(+card.dataset.id));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(+card.dataset.id);
    }
  });
});

modalClose.addEventListener('click', closeModal);
modalBg.addEventListener('click', e => { if (e.target === modalBg) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ─── Stagger reveal on load ─── */
function staggerReveal() {
  const cards = document.querySelectorAll('.proj-card');
  cards.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease, border-color 0.25s ease, box-shadow 0.25s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 80 + i * 70);
  });

  const leftItems = document.querySelectorAll('.stat, .sk, .contact-link');
  leftItems.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-8px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.35s ease, transform 0.35s ease, border-color 0.2s, background 0.2s, box-shadow 0.2s';
      el.style.opacity = '1';
      el.style.transform = 'translateX(0)';
    }, 100 + i * 40);
  });
}

document.addEventListener('DOMContentLoaded', staggerReveal);

/* ─── Experience Accordion ─── */
document.querySelectorAll('.exp-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const body   = document.getElementById(btn.getAttribute('aria-controls'));
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all panels first
    document.querySelectorAll('.exp-toggle').forEach(other => {
      other.setAttribute('aria-expanded', 'false');
      const otherBody = document.getElementById(other.getAttribute('aria-controls'));
      if (otherBody) otherBody.classList.remove('open');
    });

    // Toggle the clicked one open
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      body.classList.add('open');
    }
  });
});
