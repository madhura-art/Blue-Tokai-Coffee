/**
 * BLUE TOKAI COFFEE ROASTERS - Roasting Transformation Module ("From Green to Golden")
 */

(function () {
  'use strict';

  const roastStages = [
    {
      name: 'Green Unroasted Bean',
      stageNum: '01 / RAW',
      temp: '24°C',
      time: '0:00 MIN',
      loss: '0% Moisture Loss',
      color: '#71877A', // Muted Sage
      creaseColor: '#4F6357',
      heatOpacity: 0.2,
      desc: 'Raw specialty grade Arabica beans freshly harvested and sun-dried from high altitude southern Indian estates. Packed with moisture and latent sugars.',
      acidity: '95%',
      body: '20%',
      sweetness: '15%',
      aroma: 'Fresh Herbs & Cut Grass'
    },
    {
      name: 'First Crack / Light Roast',
      stageNum: '02 / DEVELOPMENT',
      temp: '196°C',
      time: '8:45 MIN',
      loss: '11% Moisture Loss',
      color: '#C68B59', // Golden Cinnamon
      creaseColor: '#8C5226',
      heatOpacity: 0.65,
      desc: 'Bean expands and releases trapped steam with an audible crack. Complex sugars caramelize, preserving delicate floral and citrus acidity.',
      acidity: '85%',
      body: '55%',
      sweetness: '70%',
      aroma: 'Jasmine, Meyer Lemon & Cane Sugar'
    },
    {
      name: 'Signature Medium-Dark Roast',
      stageNum: '03 / MASTER PROFILE',
      temp: '218°C',
      time: '12:30 MIN',
      loss: '16% Moisture Loss',
      color: '#3A241B', // Deep Coffee Brown
      creaseColor: '#211612',
      heatOpacity: 0.9,
      desc: 'Blue Tokai’s signature profile. Essential coffee oils emerge to the surface, delivering deep dark chocolate sweetness with toasted almond undertones.',
      acidity: '45%',
      body: '90%',
      sweetness: '95%',
      aroma: 'Dark Chocolate, Roasted Hazelnut & Fig'
    },
    {
      name: 'Fresh Artisanal Grounds',
      stageNum: '04 / BREW READY',
      temp: '24°C',
      time: 'FRESH GROUND',
      loss: 'Even Micron Size',
      color: '#2B1A13', // Espresso Dark
      creaseColor: '#1A0F0B',
      heatOpacity: 0.1,
      desc: 'Precision burr-ground to exact micron consistency, unlocking exponential surface area for pure, vibrant water extraction in your cup.',
      acidity: '70%',
      body: '85%',
      sweetness: '90%',
      aroma: 'Intense Warm Toffee & Fresh Brew Bloom'
    }
  ];

  const roastButtons = document.querySelectorAll('.roast-step-btn');
  const roastSlider = document.querySelector('.roast-slider');
  const beanSvgPath = document.querySelector('.bean-svg-path');
  const beanCreasePath = document.querySelector('.bean-crease-path');
  const heatAura = document.querySelector('.heat-aura');
  const stageTitle = document.querySelector('.roast-stage-title');
  const stageDesc = document.querySelector('.roast-stage-desc');
  const tempVal = document.querySelector('.telemetry-temp');
  const timeVal = document.querySelector('.telemetry-time');
  const aromaVal = document.querySelector('.telemetry-aroma');

  function updateRoastStage(index) {
    const stage = roastStages[index];
    if (!stage) return;

    // Update active button classes
    roastButtons.forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });

    // Sync slider value
    if (roastSlider) {
      roastSlider.value = index;
    }

    // Bean Visual Transitions
    if (beanSvgPath) {
      beanSvgPath.style.fill = stage.color;
    }
    if (beanCreasePath) {
      beanCreasePath.style.stroke = stage.creaseColor;
    }
    if (heatAura) {
      heatAura.style.opacity = stage.heatOpacity;
    }

    // Text & Telemetry Updates
    if (stageTitle) stageTitle.textContent = stage.name;
    if (stageDesc) stageDesc.textContent = stage.desc;
    if (tempVal) tempVal.textContent = stage.temp;
    if (timeVal) timeVal.textContent = stage.time;
    if (aromaVal) aromaVal.textContent = stage.aroma;
  }

  // Button clicks
  roastButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      const idx = parseInt(this.dataset.stage, 10);
      updateRoastStage(idx);
    });
  });

  // Slider change
  if (roastSlider) {
    roastSlider.addEventListener('input', function () {
      const idx = parseInt(this.value, 10);
      updateRoastStage(idx);
    });
  }

  // Initialize stage 2 (Signature Roast) as default
  updateRoastStage(2);
})();
