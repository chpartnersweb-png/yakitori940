import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const mobileMenu = document.querySelector<HTMLDetailsElement>('.mobile-nav');
const menuToggle = mobileMenu?.querySelector('summary');
const mobilePanel = mobileMenu?.querySelector<HTMLElement>('.mobile-panel');

if (mobileMenu && mobilePanel) {
  const syncPanel = () => { mobilePanel.inert = !mobileMenu.open; };
  syncPanel();
  mobileMenu.addEventListener('toggle', syncPanel);

  const closeMenu = () => {
    mobileMenu.open = false;
    syncPanel();
  };

  mobilePanel.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });

  document.addEventListener('pointerdown', (event) => {
    if (mobileMenu.open && event.target instanceof Node && !mobileMenu.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.open) {
      closeMenu();
      menuToggle?.focus();
    }
  });

  matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });
}

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add({
  animate: '(prefers-reduced-motion: no-preference)',
  wide: '(min-width: 62rem) and (min-height: 36rem)',
}, (context) => {
  if (!context.conditions?.animate) return;

  const story = document.querySelector<HTMLElement>('[data-story]');
  const horizontal = Boolean(story && context.conditions?.wide);
  story?.classList.toggle('is-horizontal', horizontal);

  const lenis = new Lenis({ syncTouch: false });
  const advanceScroll = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(advanceScroll);
  lenis.on('scroll', ScrollTrigger.update);

  function settleBeforeNavigation(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
      lenis.reset();
    }
  }

  const resetScroll = () => lenis.reset();
  document.addEventListener('click', settleBeforeNavigation);
  window.addEventListener('popstate', resetScroll);

  if (story && horizontal) {
    const track = story.querySelector('.story-track');
    const panels = [...story.querySelectorAll('.story-panel')];
    const progress = [...story.querySelectorAll('.story-progress span')];
    const header = document.querySelector('.site-header');
    const sequence = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: story,
        start: () => 'top top+=' + (header?.getBoundingClientRect().height ?? 0),
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // Each chapter gets a brief hold before and after its horizontal transition.
    for (const [index, panel] of panels.entries()) {
      sequence
        .fromTo(progress[index], { scaleX: 0 }, { scaleX: 1, duration: 1 }, index)
        .fromTo(panel.querySelector('img'), { scale: 1.08, xPercent: -2.5 }, {
          scale: 1.085, xPercent: 2.5, duration: 1.65,
        }, Math.max(0, index - 0.35));

      if (index === 0) continue;

      sequence
        .to(track, { xPercent: -100 * index, duration: 0.76, ease: 'power1.inOut' }, index - 0.38)
        .fromTo(panel.querySelector('figcaption'), { x: 22 }, { x: 0, duration: 0.65, ease: 'power2.out' }, index);
    }
  }

  // Animate only when a section is actually seen. Skipped sections keep their
  // static layout, and no element is hidden while it is waiting for an observer.
  const observer = new IntersectionObserver((entries) => {
    const anchor = document.getElementById(location.hash.slice(1));
    const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const landedAtAnchor = anchor && Math.abs(anchor.getBoundingClientRect().top - scrollPadding) < 20;

    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const element = entry.target;
      if (landedAtAnchor && anchor.contains(element)) continue;

      const photo = element.querySelector('[data-enter-photo]');
      const copy = element.querySelectorAll('[data-enter-copy]');
      context.add(() => {
        const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
        if (photo) {
          const side = element.matches('.menu-item:nth-child(even)') ? 'inset(0 0 0 22%)' : 'inset(0 22% 0 0)';
          entrance.from(photo, { clipPath: side, duration: 0.83, clearProps: 'clipPath' }, 0);
          entrance.from(photo.querySelector('img'), { scale: 1.05, duration: 0.98, clearProps: 'transform' }, 0);
        }
        if (copy.length) {
          entrance.from(copy, { opacity: 0.64, y: 18, stagger: 0.07, duration: 0.64, clearProps: 'opacity,transform' }, photo ? 0.18 : 0);
        }
      });
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

  for (const element of document.querySelectorAll('[data-enter]')) {
    if (horizontal && element.closest('[data-story]')) continue;
    if (element.getBoundingClientRect().top < 0) continue;
    observer.observe(element);
  }

  const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => {
    cancelAnimationFrame(refreshFrame);
    observer.disconnect();
    story?.classList.remove('is-horizontal');
    document.removeEventListener('click', settleBeforeNavigation);
    window.removeEventListener('popstate', resetScroll);
    gsap.ticker.remove(advanceScroll);
    lenis.destroy();
  };
});
