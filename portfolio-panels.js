/* ============================================
   Portfolio Panels - Storytelling Layer
   Synchronized with existing scroll animation
   Does NOT modify the original animation
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

// --- Initial States ---
// Panel 1 starts visible; all others hidden + slightly offset
gsap.set('.portfolio-panel--1', {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: 'blur(0px)',
  pointerEvents: 'auto'
});

gsap.set('.portfolio-panel:not(.portfolio-panel--1)', {
  opacity: 0,
  y: 40,
  scale: 0.97,
  pointerEvents: 'none'
});

// --- Timeline ---
// Total duration: 42 (extended to accommodate 21 panels)
// Each panel occupies ~1.5 units with 0.5 unit overlap (matching originals)
// Panel 1-5 preserve original timings; Panel 5 now has an exit
// Panels 6-21 generated via data loop with addPanel() helper

var T = gsap.timeline({
  scrollTrigger: {
    trigger: '.scrollTarget',
    start: 'top top',
    end: 'bottom 100%',
    scrub: 5
  }
});

// Helper: create fade-in and fade-out tweens for a panel
function addPanel(timeline, panelIndex, enterAt, exitAt, keepVisible) {
  var selector = '.portfolio-panel--' + panelIndex;
  // Fade in
  timeline.fromTo(selector,
    { opacity: 0, y: 40, scale: 0.97, pointerEvents: 'none' },
    { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto', duration: 1, ease: 'power2.inOut' },
    enterAt
  );
  // Fade out (unless keepVisible is true)
  if (!keepVisible) {
    timeline.to(selector,
      { opacity: 0, y: -40, scale: 0.97, pointerEvents: 'none', duration: 1, ease: 'power2.inOut' },
      exitAt
    );
  }
}

// ── Existing Panels 1-5 (preserved original timings) ──

// Panel 1: Fade Out (starts visible, fades out 1→2)
T.to('.portfolio-panel--1', {
  opacity: 0, y: -40, scale: 0.97, filter: 'blur(2px)',
  pointerEvents: 'none', duration: 1, ease: 'power2.inOut'
}, 1);

// Panel 2: Fade In → Fade Out
addPanel(T, 2, 1.5, 3);
// Panel 3
addPanel(T, 3, 3.5, 5);
// Panel 4
addPanel(T, 4, 5.5, 7);
// Panel 5: Fade In (original), then Fade Out (new exit)
T.fromTo('.portfolio-panel--5',
  { opacity: 0, y: 40, scale: 0.97, pointerEvents: 'none' },
  { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto', duration: 1.5, ease: 'power2.out' },
  7.5
);
T.to('.portfolio-panel--5', {
  opacity: 0, y: -40, scale: 0.97,
  pointerEvents: 'none', duration: 1, ease: 'power2.inOut'
}, 9.5);

// ── New Panels 6-21 ──
// Sequence: each panel enters at N, exits at N+1.5
// Overlap with previous exit: 0.5 (matching original panels)
var newPanels = [
  { index: 6,  enter: 10,   exit: 11.5 },
  { index: 7,  enter: 12,   exit: 13.5 },
  { index: 8,  enter: 14,   exit: 15.5 },
  { index: 9,  enter: 16,   exit: 17.5 },
  { index: 10, enter: 18,   exit: 19.5 },
  { index: 11, enter: 20,   exit: 21.5 },
  { index: 12, enter: 22,   exit: 23.5 },
  { index: 13, enter: 24,   exit: 25.5 },
  { index: 14, enter: 26,   exit: 27.5 },
  { index: 15, enter: 28,   exit: 29.5 },
  { index: 16, enter: 30,   exit: 31.5 },
  { index: 17, enter: 32,   exit: 33.5 },
  { index: 18, enter: 34,   exit: 35.5 },
  { index: 19, enter: 36,   exit: 37.5 },
  { index: 20, enter: 38,   exit: 39.5 }
];

for (var i = 0; i < newPanels.length; i++) {
  var p = newPanels[i];
  addPanel(T, p.index, p.enter, p.exit);
}

// Panel 21: Fade In → Stay (last panel, enter at 40, runs to 42)
T.fromTo('.portfolio-panel--21',
  { opacity: 0, y: 40, scale: 0.97, pointerEvents: 'none' },
  { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto', duration: 2, ease: 'power2.out' },
  40
);
