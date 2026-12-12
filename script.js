// =========================================================
// TANXX REALM — STUDIO & AI SHOWREEL INTERACTIONS
// =========================================================

// 1. Category Filter for Work Cards
const filterButtons = document.querySelectorAll('.tag-pill');

function applyCategoryFilter(filter) {
  document.querySelectorAll('.work-card').forEach((card) => {
    if (filter === 'all' || card.dataset.category === filter) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyCategoryFilter(btn.dataset.filter);
  });
});

// 2. Filter 15 AI-Assisted Video Reels
const aiReelFilter = document.getElementById('aiReelFilter');
const aiReelItems = document.querySelectorAll('.ai-sequence-item');

if (aiReelFilter && aiReelItems.length) {
  aiReelFilter.addEventListener('input', () => {
    const query = aiReelFilter.value.trim().toLowerCase();
    aiReelItems.forEach((item) => {
      const hay = (item.dataset.search || item.textContent || '').toLowerCase();
      item.classList.toggle('hidden', Boolean(query) && !hay.includes(query));
    });
  });
}

// 3. Copy Reel Link Buttons
document.querySelectorAll('.copy-link-btn').forEach((btn) => {
  btn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const url = btn.dataset.url || '';
    if (!url) return;
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = 'Copied!';
    } catch {
      const helper = document.createElement('textarea');
      helper.value = url;
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
      btn.textContent = 'Copied!';
    }
    setTimeout(() => {
      btn.textContent = original;
    }, 1600);
  });
});

// 4. Adaptive Lightbox Modal (Supports 16:9 Widescreen & 9:16 Vertical Shorts)
const modal = document.getElementById('videoModal');
const modalDialog = document.getElementById('modalDialog');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalPlayerWrap = document.getElementById('modalPlayerWrap');
const closeModalBtn = document.getElementById('closeModalBtn');
const openShowreelBtn = document.getElementById('openShowreelBtn');

function openVideoModal({ title, meta, youtubeId, aspect = '16:9' }) {
  modalTitle.textContent = title;
  modalMeta.textContent = meta;
  modalPlayerWrap.innerHTML = '';

  if (aspect === '9:16') {
    modalDialog.classList.add('vertical-mode');
  } else {
    modalDialog.classList.remove('vertical-mode');
  }

  if (youtubeId) {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    modalPlayerWrap.appendChild(iframe);
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeVideoModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalPlayerWrap.innerHTML = '';
  modalDialog.classList.remove('vertical-mode');
}

document.querySelectorAll('.preview-thumb, .reel-thumb').forEach((img) => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
  });
});

document.querySelectorAll('.work-card').forEach((card) => {
  card.addEventListener('click', () => {
    if (card.dataset.external) {
      window.open(card.dataset.external, '_blank', 'noopener,noreferrer');
      return;
    }
    openVideoModal({
      title: card.dataset.title,
      meta: card.dataset.meta,
      youtubeId: card.dataset.youtube,
      aspect: card.dataset.aspect || '16:9'
    });
  });
});

if (openShowreelBtn) {
  openShowreelBtn.addEventListener('click', () => {
    openVideoModal({
      title: 'Featured Edit Showcase — TANXXX Studio',
      meta: 'Video Editing • Motion Graphics • Color Grading',
      youtubeId: 'Tg4f6Ry1Of8',
      aspect: '16:9'
    });
  });
}

closeModalBtn.addEventListener('click', closeVideoModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeVideoModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeVideoModal();
});

// 5. Interactive Workflow Tabs
const processSteps = [
  {
    title: 'Discover & Narrative Blueprint',
    desc: 'Share your raw footage, AI prompts/voiceover direction, track/beat references, and target platform. We lock in the hook structure, beat sync, pacing style, and aspect ratios before cutting frame one.'
  },
  {
    title: 'Rhythmic Assembly & Motion Design',
    desc: 'Frame-accurate timeline cutting paired with Higgsfield AI shots, ElevenLabs voice/audio, After Effects typography, speed ramps, and layered sound effects.'
  },
  {
    title: 'Color Grade, Mix & Final Master',
    desc: 'Cinema color grading in DaVinci Resolve, FL Studio audio polish, and multi-format exports (16:9 4K + 9:16 H.264 Reels) ready to publish.'
  }
];

const processTabs = document.querySelectorAll('.process-tab');
const processContent = document.getElementById('processContent');

processTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    processTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const step = processSteps[Number(tab.dataset.step)];
    processContent.innerHTML = `<h3>${step.title}</h3><p>${step.desc}</p>`;
  });
});

// 6. Scroll Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

// 7. Smooth Swipe & Click Handler for 1-Page Vertical Reels Strip
const reelsTrack = document.getElementById('reelsTrack');
const reelsPrevBtn = document.getElementById('reelsPrevBtn');
const reelsNextBtn = document.getElementById('reelsNextBtn');

if (reelsTrack) {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let dragged = false;

  reelsTrack.addEventListener('mousedown', (e) => {
    isDown = true;
    dragged = false;
    startX = e.pageX - reelsTrack.offsetLeft;
    scrollLeft = reelsTrack.scrollLeft;
  });

  reelsTrack.addEventListener('mouseleave', () => {
    isDown = false;
  });

  reelsTrack.addEventListener('mouseup', () => {
    isDown = false;
    setTimeout(() => { dragged = false; }, 50);
  });

  reelsTrack.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - reelsTrack.offsetLeft;
    const walk = (x - startX) * 1.25;
    if (Math.abs(walk) > 6) dragged = true;
    reelsTrack.scrollLeft = scrollLeft - walk;
  });

  if (reelsPrevBtn) {
    reelsPrevBtn.addEventListener('click', () => {
      reelsTrack.scrollBy({ left: -280, behavior: 'smooth' });
    });
  }

  if (reelsNextBtn) {
    reelsNextBtn.addEventListener('click', () => {
      reelsTrack.scrollBy({ left: 280, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.reel-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (dragged) return;
      openVideoModal({
        title: card.dataset.title,
        meta: card.dataset.meta,
        youtubeId: card.dataset.youtube,
        aspect: card.dataset.aspect || '9:16'
      });
    });
  });
}

// 8. Copy ATS Resume Snapshot
const copyResumeBtn = document.getElementById('copyResumeBtn');
const atsResumeText = document.getElementById('atsResumeText');
const copyResumeStatus = document.getElementById('copyResumeStatus');

if (copyResumeBtn && atsResumeText) {
  copyResumeBtn.addEventListener('click', async () => {
    const text = atsResumeText.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
      if (copyResumeStatus) copyResumeStatus.textContent = 'Copied resume text to clipboard!';
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
      if (copyResumeStatus) copyResumeStatus.textContent = 'Copied resume text to clipboard!';
    }
  });
}
