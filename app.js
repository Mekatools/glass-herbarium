/**
 * THE GLASS HERBARIUM (1894) — INTERACTIVE ENGINE
 * Features:
 * - 60 FPS Ambient Spore & Sunbeam Canvas (Performance optimized, capped DPR)
 * - Inertia-driven Loupe Physics & Coordinate Refraction
 * - Specimen Micro-Engraving Decryption
 * - Tactile Web Audio Synthetic Glass Resonator
 * - Archival Dossier State Management & Vault Peak Experience
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. CONTINUOUS LIVING ATMOSPHERE (60 FPS DUST & SPORE CANVAS)
     ========================================================================== */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // High-DPI support capped at 2 to preserve battery and 60 FPS performance
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  
  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Micro-spore particles definition
  const sporeCount = 42;
  const spores = Array.from({ length: sporeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.8 + 0.6,
    speedY: Math.random() * -0.35 - 0.08,
    speedX: (Math.random() - 0.5) * 0.25,
    opacity: Math.random() * 0.45 + 0.15,
    pulseSpeed: Math.random() * 0.02 + 0.008,
    pulse: Math.random() * Math.PI
  }));

  let isTabVisible = true;
  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    if (isTabVisible) requestAnimationFrame(renderSporeField);
  });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderSporeField() {
    if (!isTabVisible) return;

    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion) {
      for (let i = 0; i < spores.length; i++) {
        const s = spores[i];
        s.y += s.speedY;
        s.x += s.speedX;
        s.pulse += s.pulseSpeed;

        // Wrap around viewport boundaries organically
        if (s.y < -10) s.y = height + 10;
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;

        const currentOpacity = s.opacity * (0.6 + 0.4 * Math.sin(s.pulse));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 138, 68, ${currentOpacity})`;
        ctx.fill();
      }
    }

    requestAnimationFrame(renderSporeField);
  }
  requestAnimationFrame(renderSporeField);


  /* ==========================================================================
     2. TACTILE SYNTHETIC SOUND ENGINE (Pure Web Audio API)
     ========================================================================== */
  let audioCtx = null;

  function playAcousticTick(pitch = 520, duration = 0.04) {
    if (prefersReducedMotion) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Audio autoplay gracefully suppressed if user hasn't interacted
    }
  }


  /* ==========================================================================
     3. REFRACTION LOUPE & SPRING-LERP PHYSICS
     ========================================================================== */
  const loupe = document.getElementById('loupe');
  const loupeReading = document.getElementById('loupe-reading');
  const specimenCards = document.querySelectorAll('.specimen-card');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let loupeX = mouseX;
  let loupeY = mouseY;
  const lerpFactor = 0.14; // Smooth physical glass inertia

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateLoupePhysics() {
    // Linear interpolation for weighted brass handle weight
    loupeX += (mouseX - loupeX) * lerpFactor;
    loupeY += (mouseY - loupeY) * lerpFactor;

    loupe.style.transform = `translate3d(${loupeX}px, ${loupeY}px, 0) translate(-50%, -50%)`;

    checkSpecimenAlignment();
    requestAnimationFrame(updateLoupePhysics);
  }
  requestAnimationFrame(updateLoupePhysics);


  /* ==========================================================================
     4. BOTANICAL CRYPTOGRAPHY & DISCOVERY SYSTEM
     ========================================================================== */
  const discoveredKeys = {
    belladonna: false,
    somniferum: false,
    lycopodium: false
  };

  const statusLabel = document.querySelector('.status-label');
  const vaultBtn = document.getElementById('vault-btn');
  const dossierTab = document.getElementById('dossier-toggle');
  const dossier = document.getElementById('dossier');

  // Dossier Toggle interaction
  dossierTab.addEventListener('click', () => {
    dossier.classList.toggle('is-open');
    playAcousticTick(380, 0.06);
  });

  function checkSpecimenAlignment() {
    let hoveredCard = null;

    specimenCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      // Distance from center of glass lens to center of specimen
      const dist = Math.hypot(loupeX - cardCenterX, loupeY - cardCenterY);

      if (dist < 130) {
        hoveredCard = card;
      }
    });

    if (hoveredCard) {
      loupe.classList.add('is-active');
      hoveredCard.classList.add('is-magnified');

      const cipherText = hoveredCard.getAttribute('data-cipher');
      loupeReading.textContent = cipherText;

      const specimenId = hoveredCard.getAttribute('data-specimen');
      if (!discoveredKeys[specimenId]) {
        unlockSpecimenKey(specimenId, cipherText, hoveredCard);
      }
    } else {
      loupe.classList.remove('is-active');
      specimenCards.forEach((c) => c.classList.remove('is-magnified'));
      loupeReading.textContent = 'Hover over a specimen slide';
    }
  }

  // Mobile touch fallback: tapping on a card activates and inspects it
  specimenCards.forEach((card) => {
    card.addEventListener('click', () => {
      const specimenId = card.getAttribute('data-specimen');
      const cipherText = card.getAttribute('data-cipher');
      
      card.classList.add('is-magnified');
      loupeReading.textContent = cipherText;
      
      if (!discoveredKeys[specimenId]) {
        unlockSpecimenKey(specimenId, cipherText, card);
      }
    });
  });

  function unlockSpecimenKey(id, cipherValue, cardElement) {
    discoveredKeys[id] = true;
    cardElement.classList.add('is-unlocked');
    playAcousticTick(680, 0.08);

    // Update Dossier Slot
    const slot = document.getElementById(`slot-${id}`);
    if (slot) {
      slot.classList.add('is-filled');
      const slotVal = slot.querySelector('.slot-value');
      if (slotVal) slotVal.textContent = cipherValue;
    }

    // Auto-open dossier briefly on first discovery to show progress
    dossier.classList.add('is-open');

    // Check remaining keys
    const remaining = Object.values(discoveredKeys).filter((v) => !v).length;

    if (remaining === 0) {
      // All 3 unlocked!
      statusLabel.textContent = 'Vault Ready: Coordinates Aligned';
      statusLabel.style.color = '#B88A44';
      vaultBtn.removeAttribute('disabled');
      vaultBtn.classList.add('is-unlocked');
      vaultBtn.textContent = 'Open Secret Compartment';
      playAcousticTick(880, 0.12);
    } else {
      statusLabel.textContent = `Vault Sealed: ${remaining} Botanical Key${remaining > 1 ? 's' : ''} Remaining`;
    }
  }


  /* ==========================================================================
     5. PEAK-END REVEAL: VAULT COMPARTMENT MODAL
     ========================================================================== */
  const vaultModal = document.getElementById('vault-modal');
  const closeModalBtn = document.getElementById('close-modal');

  vaultBtn.addEventListener('click', () => {
    if (vaultBtn.classList.contains('is-unlocked')) {
      vaultModal.classList.add('is-active');
      vaultModal.setAttribute('aria-hidden', 'false');
      playAcousticTick(440, 0.1);
    }
  });

  closeModalBtn.addEventListener('click', () => {
    vaultModal.classList.remove('is-active');
    vaultModal.setAttribute('aria-hidden', 'true');
    playAcousticTick(320, 0.04);
  });

  // Close modal when clicking outside card or pressing Escape
  vaultModal.addEventListener('click', (e) => {
    if (e.target === vaultModal) {
      vaultModal.classList.remove('is-active');
      vaultModal.setAttribute('aria-hidden', 'true');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && vaultModal.classList.contains('is-active')) {
      vaultModal.classList.remove('is-active');
      vaultModal.setAttribute('aria-hidden', 'true');
    }
  });

});
