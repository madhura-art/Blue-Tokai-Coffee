/**
 * BLUE TOKAI COFFEE ROASTERS - Coffee Physics & Ambient Interaction Engine
 */

(function () {
  'use strict';

  // Hero Mouse Parallax Rig
  const heroSection = document.querySelector('.hero-section');
  const coffeeRig = document.querySelector('.coffee-rig-container');
  const floatBeans = document.querySelectorAll('.float-bean');

  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;
  const ease = 0.08;

  if (heroSection && coffeeRig && window.innerWidth > 768) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      mouseX = (e.clientX - rect.left - centerX) / centerX;
      mouseY = (e.clientY - rect.top - centerY) / centerY;
    });

    heroSection.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
    });

    function renderParallax() {
      currentX += (mouseX - currentX) * ease;
      currentY += (mouseY - currentY) * ease;

      // 3D Cup Tilt
      const rotateY = currentX * 12;
      const rotateX = -currentY * 10;
      const translateX = currentX * 18;
      const translateY = currentY * 12;

      coffeeRig.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

      // Floating beans layered depth parallax
      floatBeans.forEach((bean, index) => {
        const factor = (index + 1) * 14;
        const bX = -currentX * factor;
        const bY = -currentY * factor;
        bean.style.transform = `translate3d(${bX}px, ${bY}px, 0)`;
      });

      requestAnimationFrame(renderParallax);
    }

    renderParallax();
  }

  // Interactive Liquid Boost on Hero Cup Click
  const coffeeCup = document.querySelector('.coffee-cup-outer');
  const liquidVol = document.querySelector('.liquid-volume');

  if (coffeeCup && liquidVol) {
    coffeeCup.addEventListener('click', () => {
      // Trigger a visual surge in liquid
      liquidVol.style.transition = 'height 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
      liquidVol.style.height = '72%';

      setTimeout(() => {
        liquidVol.style.transition = 'height 0.8s ease-out';
        liquidVol.style.height = '62%';
      }, 400);
    });
  }

  // Cold Brew Ice Cube Dynamic Wobble on Hover
  const coldStage = document.querySelector('.cold-glass-stage');
  const iceCubes = document.querySelectorAll('.ice-cube');

  if (coldStage && iceCubes.length > 0) {
    coldStage.addEventListener('mousemove', (e) => {
      const rect = coldStage.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      iceCubes.forEach((cube, idx) => {
        const factor = (idx + 1) * 8;
        cube.style.transform = `translate(${relX * factor}px, ${relY * factor}px) rotate(${relX * 25}deg)`;
      });
    });

    coldStage.addEventListener('mouseleave', () => {
      iceCubes.forEach((cube) => {
        cube.style.transform = '';
      });
    });
  }

  // Cold Coffee Flavor Toggle Switcher
  const flavorRows = document.querySelectorAll('.flavor-row');
  const coldLiquid = document.querySelector('.cold-coffee-liquid');

  if (flavorRows.length > 0 && coldLiquid) {
    flavorRows.forEach((row) => {
      row.addEventListener('click', function () {
        flavorRows.forEach((r) => r.classList.remove('active'));
        this.classList.add('active');

        const flavor = this.dataset.flavor;
        if (flavor === 'classic') {
          coldLiquid.style.background = 'linear-gradient(180deg, rgba(185, 130, 82, 0.85) 0%, #3A241B 40%, #211612 100%)';
        } else if (flavor === 'tonic') {
          coldLiquid.style.background = 'linear-gradient(180deg, rgba(212, 163, 115, 0.65) 0%, rgba(185, 130, 82, 0.9) 35%, #211612 85%)';
        } else if (flavor === 'nitro') {
          coldLiquid.style.background = 'linear-gradient(180deg, rgba(255, 248, 236, 0.9) 0%, #B98252 25%, #211612 90%)';
        }
      });
    });
  }
})();
