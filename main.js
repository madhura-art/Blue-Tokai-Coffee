/**
 * BLUE TOKAI COFFEE ROASTERS - Main UI Controller & Interactions
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. Custom Magnetic Cursor (Desktop Only)
  // ==========================================================================
  const cursorDot = document.querySelector('.custom-cursor');
  const cursorFollower = document.querySelector('.custom-cursor-follower');
  const cursorText = document.querySelector('.cursor-text');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;

  if (cursorDot && cursorFollower && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    function renderCursor() {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      cursorFollower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    }
    renderCursor();

    // Hover triggers for buttons and links
    const interactiveElements = document.querySelectorAll('a, button, .menu-item-card, .flavor-row, .roast-step-btn');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
      });
    });

    // Gallery and visual cards custom "VIEW" badge
    const viewElements = document.querySelectorAll('.gallery-item, .featured-img-container, .story-img-main');
    viewElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-view');
        if (cursorText) cursorText.textContent = 'VIEW';
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-view');
        if (cursorText) cursorText.textContent = '';
      });
    });
  }

  // ==========================================================================
  // 2. Mobile Hamburger Menu
  // ==========================================================================
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // ==========================================================================
  // 3. Menu Category Filter
  // ==========================================================================
  const menuTabs = document.querySelectorAll('.menu-tab-btn');
  const menuCards = document.querySelectorAll('.menu-item-card');

  if (menuTabs.length > 0 && menuCards.length > 0) {
    menuTabs.forEach((tab) => {
      tab.addEventListener('click', function () {
        menuTabs.forEach((t) => t.classList.remove('active'));
        this.classList.add('active');

        const category = this.dataset.category;

        menuCards.forEach((card) => {
          if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // ==========================================================================
  // 4. Quick Tasting / Order Drawer Modal
  // ==========================================================================
  const drawerBackdrop = document.querySelector('.order-drawer-backdrop');
  const orderDrawer = document.querySelector('.order-drawer');
  const drawerClose = document.querySelector('.drawer-close');
  const drawerItemTitle = document.querySelector('.drawer-item-title');
  const drawerItemPrice = document.querySelector('.drawer-item-price');
  const drawerItemDesc = document.querySelector('.drawer-item-desc');
  const drawerItemImg = document.querySelector('.drawer-item-img');
  const addToOrderBtns = document.querySelectorAll('.menu-add-btn, .btn-quick-order');

  function openDrawer(itemData) {
    if (drawerItemTitle) drawerItemTitle.textContent = itemData.title;
    if (drawerItemPrice) drawerItemPrice.textContent = itemData.price;
    if (drawerItemDesc) drawerItemDesc.textContent = itemData.desc;
    if (drawerItemImg && itemData.img) drawerItemImg.src = itemData.img;

    if (drawerBackdrop) drawerBackdrop.classList.add('active');
    if (orderDrawer) orderDrawer.classList.add('active');
  }

  function closeDrawer() {
    if (drawerBackdrop) drawerBackdrop.classList.remove('active');
    if (orderDrawer) orderDrawer.classList.remove('active');
  }

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  addToOrderBtns.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const card = this.closest('.menu-item-card') || document.querySelector('.featured-section');
      const title = card.querySelector('.menu-item-title, .featured-title')?.textContent || 'Attikan Estate Specialty Roast';
      const price = card.querySelector('.menu-price-tag, .featured-price')?.textContent || '₹550';
      const desc = card.querySelector('.menu-item-desc, .featured-desc')?.textContent || 'Specialty Arabica single-origin roasted fresh to order.';
      const img = card.querySelector('img')?.src || '';

      openDrawer({ title, price, desc, img });
    });
  });

  // Drawer Option Pills (Grind and Weight selection)
  const optionPills = document.querySelectorAll('.drawer-option-pill');
  optionPills.forEach((pill) => {
    pill.addEventListener('click', function () {
      const parentGroup = this.parentElement;
      parentGroup.querySelectorAll('.drawer-option-pill').forEach((p) => p.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Drawer Submit Action (Toast Notification)
  const drawerConfirmBtn = document.querySelector('.drawer-confirm-btn');
  if (drawerConfirmBtn) {
    drawerConfirmBtn.addEventListener('click', () => {
      closeDrawer();
      showToast('Fresh bag added to your tasting flight!');
    });
  }

  function showToast(message) {
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: var(--color-espresso);
      color: var(--color-cream);
      padding: 1rem 1.75rem;
      border-radius: var(--radius-pill);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      z-index: 10000;
      border: 1px solid var(--color-caramel);
      animation: toastIn 0.4s var(--ease-smooth);
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // ==========================================================================
  // 5. Café Location Switcher
  // ==========================================================================
  const cafeLocations = {
    goregaon: {
      name: 'Blue Tokai — Goregaon East',
      city: 'Mumbai',
      address: 'Unit 4, Ground Floor, Nirlon Knowledge Park, Western Express Hwy, Goregaon East, Mumbai 400063',
      hours: 'Mon – Sun: 7:30 AM – 11:00 PM',
      amenities: ['Pet Friendly', 'Slow Pour-Over Bar', 'Artisan Sourdough Bakery', 'Gigabit WiFi', 'Outdoor Garden Seating'],
      pinX: '55%',
      pinY: '48%'
    },
    bandra: {
      name: 'Blue Tokai — Bandra West',
      city: 'Mumbai',
      address: 'Mayflower Building, 33rd Road, Off Pali Hill, Bandra West, Mumbai 400050',
      hours: 'Mon – Sun: 7:00 AM – 11:30 PM',
      amenities: ['Artisan Bakery', 'Specialty Cupping Table', 'Pet Friendly', 'Cold Brew on Tap'],
      pinX: '42%',
      pinY: '60%'
    },
    indiranagar: {
      name: 'Blue Tokai — Indiranagar',
      city: 'Bengaluru',
      address: '583, 12th Main Road, 2nd Stage, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
      hours: 'Mon – Sun: 8:00 AM – 11:00 PM',
      amenities: ['Lush Courtyard', 'Espresso Tasting Flight', 'Sourdough Kitchen', 'Pet Friendly'],
      pinX: '68%',
      pinY: '52%'
    },
    connaught: {
      name: 'Blue Tokai — Connaught Place',
      city: 'New Delhi',
      address: 'M-Block, Outer Circle, Connaught Place, New Delhi 110001',
      hours: 'Mon – Sun: 8:00 AM – 10:30 PM',
      amenities: ['Heritage Architecture', 'Filter Bar', 'Specialty Roaster Showcase', 'Fast Wi-Fi'],
      pinX: '50%',
      pinY: '35%'
    }
  };

  const locTabs = document.querySelectorAll('.loc-tab-btn');
  const locTitle = document.querySelector('.cafe-loc-title');
  const locAddress = document.querySelector('.cafe-address');
  const locHours = document.querySelector('.cafe-hours-text');
  const locAmenities = document.querySelector('.cafe-amenities');
  const radarPin = document.querySelector('.radar-pin-wrap');

  if (locTabs.length > 0) {
    locTabs.forEach((tab) => {
      tab.addEventListener('click', function () {
        locTabs.forEach((t) => t.classList.remove('active'));
        this.classList.add('active');

        const key = this.dataset.location;
        const loc = cafeLocations[key];
        if (!loc) return;

        if (locTitle) locTitle.textContent = loc.name;
        if (locAddress) locAddress.textContent = loc.address;
        if (locHours) locHours.textContent = loc.hours;

        if (locAmenities) {
          locAmenities.innerHTML = loc.amenities
            .map((amenity) => `<span class="amenity-tag">${amenity}</span>`)
            .join('');
        }

        if (radarPin) {
          radarPin.style.left = loc.pinX;
          radarPin.style.top = loc.pinY;
        }
      });
    });
  }

  // ==========================================================================
  // 6. Newsletter Form
  // ==========================================================================
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      if (input && input.value) {
        showToast('Welcome to the Blue Tokai Coffee Club!');
        input.value = '';
      }
    });
  }

  // ==========================================================================
  // 7. Coffee Gallery Lightbox Modal
  // ==========================================================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCount = document.getElementById('lightboxCount');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  const galleryData = Array.from(galleryItems).map((item) => {
    const img = item.querySelector('img');
    return {
      src: img ? img.src : '',
      alt: img ? img.alt : 'Coffee Roastery Moment',
      title: item.dataset.title || (img ? img.alt : 'Moments in the Roastery'),
      caption: item.dataset.caption || 'Specialty coffee craftsmanship and roastery moments at Blue Tokai.'
    };
  });

  function updateLightboxContent(index) {
    if (galleryData.length === 0) return;
    currentGalleryIndex = (index + galleryData.length) % galleryData.length;
    const data = galleryData[currentGalleryIndex];

    if (lightboxImg) {
      lightboxImg.classList.add('fade-out');
      setTimeout(() => {
        lightboxImg.src = data.src;
        lightboxImg.alt = data.alt;
        lightboxImg.onload = () => {
          lightboxImg.classList.remove('fade-out');
        };
        setTimeout(() => lightboxImg.classList.remove('fade-out'), 60);
      }, 150);
    }

    if (lightboxTitle) lightboxTitle.textContent = data.title;
    if (lightboxCaption) lightboxCaption.textContent = data.caption;
    if (lightboxCount) lightboxCount.textContent = `${currentGalleryIndex + 1} / ${galleryData.length}`;
  }

  function openLightbox(index) {
    updateLightboxContent(index);
    if (lightbox) {
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.body.classList.remove('cursor-view');
      if (cursorText) cursorText.textContent = '';
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      updateLightboxContent(currentGalleryIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      updateLightboxContent(currentGalleryIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightboxContent(currentGalleryIndex - 1);
    if (e.key === 'ArrowRight') updateLightboxContent(currentGalleryIndex + 1);
  });
})();
