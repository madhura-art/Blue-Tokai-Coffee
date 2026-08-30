/**
 * BLUE TOKAI COFFEE ROASTERS - GSAP ScrollTrigger & Lenis Smooth Scroll System
 */

(function () {
  'use strict';

  // Initialize Lenis Smooth Scroll
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }

  // Scroll Progress Bar Update
  const progressBar = document.querySelector('.scroll-progress-bar');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    // Header Floating State
    const header = document.querySelector('.site-header');
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // GSAP Animations & ScrollTriggers
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Text Entrance
    gsap.from('.hero-headline', {
      duration: 1.2,
      y: 40,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.2
    });

    gsap.from('.hero-description', {
      duration: 1.1,
      y: 25,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.4
    });

    gsap.from('.hero-cta-group', {
      duration: 1.0,
      y: 20,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.6
    });

    // Section Title Reveals
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach((title) => {
      gsap.from(title, {
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 35,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out'
      });
    });

    // Coffee Story Section Dual Image Reveal
    gsap.from('.story-img-main', {
      scrollTrigger: {
        trigger: '.story-section',
        start: 'top 75%'
      },
      scale: 0.92,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out'
    });

    gsap.from('.story-img-floating', {
      scrollTrigger: {
        trigger: '.story-section',
        start: 'top 70%'
      },
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.2
    });

    // Section 7: "FROM BEAN TO BREW" Horizontal Scroll (Desktop)
    const journeySection = document.querySelector('.journey-section');
    const journeyTrack = document.querySelector('.journey-track');
    const beanTracker = document.querySelector('.journey-bean-tracker');
    const progressFill = document.querySelector('.journey-progress-fill');

    if (journeySection && journeyTrack && window.innerWidth > 768) {
      const getScrollAmount = () => {
        const trackWidth = journeyTrack.scrollWidth;
        return -(trackWidth - window.innerWidth + 120);
      };

      const tween = gsap.to(journeyTrack, {
        x: getScrollAmount,
        ease: 'none'
      });

      ScrollTrigger.create({
        trigger: journeySection,
        start: 'top 10%',
        end: () => `+=${journeyTrack.scrollWidth - window.innerWidth + 400}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progressFill) {
            progressFill.style.width = `${progress * 100}%`;
          }
          if (beanTracker) {
            beanTracker.style.left = `${progress * 100}%`;
          }
        }
      });
    }

    // Menu Cards Staggered Reveal
    gsap.from('.menu-item-card', {
      scrollTrigger: {
        trigger: '.menu-cards-grid',
        start: 'top 80%'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out'
    });

    // Customer Reviews Drift
    gsap.from('.review-card', {
      scrollTrigger: {
        trigger: '.reviews-grid',
        start: 'top 85%'
      },
      y: 35,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: 'power3.out'
    });

    // Finale WOW Cup Reveal
    gsap.from('.finale-cup-stage', {
      scrollTrigger: {
        trigger: '.finale-section',
        start: 'top 75%'
      },
      scale: 0.85,
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: 'back.out(1.4)'
    });
  }

  // Scroll to Brew smooth trigger
  const scrollCue = document.querySelector('.hero-scroll-cue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const storySec = document.querySelector('.story-section');
      if (storySec) {
        if (lenis) {
          lenis.scrollTo(storySec);
        } else {
          storySec.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }
})();
