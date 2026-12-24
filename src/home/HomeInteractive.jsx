import { Component, lazy, Suspense, useEffect, useState } from 'react';
import TextLoop from './TextLoop.jsx';

const Lanyard = lazy(() => import('./lanyard/Lanyard.jsx'));

// Keep the title and navigation available if the optional 3D scene fails.
class BadgeBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function selectNextHomeEvent(events, now = Date.now()) {
  return events
    .filter(event => event.showOnHomeCard)
    .map(event => ({
      event,
      start: Date.parse(event.startAt),
      end: Date.parse(event.endAt ?? event.startAt)
    }))
    .filter(({ start, end }) => Number.isFinite(start) && Number.isFinite(end) && end > now)
    .sort((a, b) => a.start - b.start)[0]?.event ?? null;
}

export default function HomeInteractive() {
  const [homeCardEvent, setHomeCardEvent] = useState(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(() => !document.hidden);
  const [threeReady, setThreeReady] = useState(null);

  useEffect(() => {
    let active = true;
    let rolloverTimer;

    fetch('/assets/data/upcomingevent.json')
      .then(response => {
        if (!response.ok) throw new Error(`Unable to load events (${response.status})`);
        return response.json();
      })
      .then(data => {
        if (!active) return;
        const upcoming = Array.isArray(data.upcoming) ? data.upcoming : [];

        const updateHomeCard = () => {
          const nextEvent = selectNextHomeEvent(upcoming);
          setHomeCardEvent(nextEvent);

          window.clearTimeout(rolloverTimer);
          if (!nextEvent) return;

          const rolloverDelay = Date.parse(nextEvent.endAt ?? nextEvent.startAt) - Date.now() + 1000;
          rolloverTimer = window.setTimeout(updateHomeCard, Math.min(rolloverDelay, 2147483647));
        };

        updateHomeCard();
      })
      .catch(error => console.error('Unable to load the home card event:', error));

    return () => {
      active = false;
      window.clearTimeout(rolloverTimer);
    };
  }, []);

  useEffect(() => {
    const hero = document.querySelector('.immersive-hero');
    if (!hero || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => setDocumentVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    // The draggable badge captures vertical swipes. Keep touch scrolling native.
    const simpleHero = window.matchMedia('(pointer: coarse), (max-width: 700px), (max-height: 540px), (prefers-reduced-motion: reduce)');
    const chooseBadge = () => {
      if (simpleHero.matches) {
        setThreeReady(false);
        return;
      }
      const gl = document.createElement('canvas').getContext('webgl2');
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      setThreeReady(Boolean(gl));
    };
    const frame = window.requestAnimationFrame(chooseBadge);
    simpleHero.addEventListener('change', chooseBadge);
    return () => {
      window.cancelAnimationFrame(frame);
      simpleHero.removeEventListener('change', chooseBadge);
    };
  }, []);

  const links = (
    <div className="hero-links">
      <a href="#about">About Temple IEEE <span aria-hidden="true">↓</span></a>
      {homeCardEvent && <a href="/pages/ieee/events.html#upcoming-events">{homeCardEvent.title}</a>}
    </div>
  );

  return (
    <>
      <div className="immersive-content">
        <h1 id="hero-title" className="immersive-wordmark">
          <span>TEMPLE</span><span>IEEE</span>
        </h1>
        <TextLoop
          text="Workshop Innovation Mentorship"
          shape="wave"
          speed={50}
          direction="forward"
          separator="✦"
          curviness={40}
          fontSize={32}
          fontWeight={700}
          letterSpacing={3}
          uppercase
          color="#ffffff"
          ribbon
          ribbonColor="#17394b"
          ribbonWidth={60}
          pauseOnHover={false}
        />
      </div>
      <BadgeBoundary fallback={links}>
        {threeReady === null ? null : threeReady ? (
          <aside className="hero-lanyard" aria-label="Click the Temple IEEE badge to flip it, or drag it down to continue">
            {heroVisible && documentVisible && (
              <Suspense fallback={null}>
                <Lanyard
                  position={[0, 0, 20]}
                  gravity={[0, -40, 0]}
                  frontImage="/favicon.png"
                  backImage={homeCardEvent?.image ?? null}
                  frontCaption="CLICK OR PULL DOWN"
                  frontImageFit="contain"
                  backImageFit="contain"
                  lanyardWidth={0.5}
                  nextPageTarget="#about"
                />
              </Suspense>
            )}
          </aside>
        ) : links}
      </BadgeBoundary>
    </>
  );
}
