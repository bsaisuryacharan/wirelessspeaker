"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_EPSILON = 1 / 48;

export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const pageRef = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const page = pageRef.current;
      const film = filmRef.current;
      const story = page?.querySelector<HTMLElement>("[data-film-story]");

      if (!page || !film || !story) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const requestFrame =
        window.requestAnimationFrame?.bind(window) ??
        ((callback: FrameRequestCallback) =>
          window.setTimeout(() => callback(Date.now()), 16));
      const cancelFrame =
        window.cancelAnimationFrame?.bind(window) ?? window.clearTimeout.bind(window);
      let frameRequest = 0;
      let requestedTime = 0;

      const commitFilmFrame = () => {
        frameRequest = 0;
        if (Math.abs(film.currentTime - requestedTime) > FRAME_EPSILON) {
          film.currentTime = requestedTime;
        }
      };

      const scheduleFilmFrame = () => {
        if (!frameRequest) {
          frameRequest = requestFrame(commitFilmFrame);
        }
      };

      const setupFilm = contextSafe(() => {
        if (
          reduceMotion ||
          !Number.isFinite(film.duration) ||
          !film.duration ||
          ScrollTrigger.getById("noctra-s1-master-film")
        ) {
          return;
        }

        film.pause();
        film.currentTime = 0.001;

        const firstFrame = 0.001;
        const lastFrame = Math.max(firstFrame, film.duration - 1 / 24);

        ScrollTrigger.create({
          id: "noctra-s1-master-film",
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            requestedTime =
              firstFrame + self.progress * (lastFrame - firstFrame);
            scheduleFilmFrame();
            page.style.setProperty("--film-progress", `${self.progress}`);
          },
        });

        ScrollTrigger.refresh();
      });

      film.pause();
      film.addEventListener("loadedmetadata", setupFilm, { once: true });
      if (film.readyState >= 1) setupFilm();

      if (!reduceMotion) {
        gsap
          .timeline({ defaults: { duration: 1, ease: "power3.out" } })
          .from(".hero-kicker", { autoAlpha: 0, y: 16 })
          .from(".hero-title", { autoAlpha: 0, yPercent: 14 }, "<0.12")
          .from(".hero-tagline", { autoAlpha: 0, y: 20 }, "<0.18")
          .from(".hero-description", { autoAlpha: 0, y: 20 }, "<0.08");

        ScrollTrigger.batch("[data-reveal]", {
          start: "top 82%",
          once: true,
          interval: 0.08,
          batchMax: 5,
          onEnter: (elements) => {
            gsap.fromTo(
              elements,
              { autoAlpha: 0, y: 34 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                ease: "power3.out",
                stagger: 0.08,
                overwrite: "auto",
              },
            );
          },
        });
      }

      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });

      return () => {
        film.removeEventListener("loadedmetadata", setupFilm);
        window.removeEventListener("load", refresh);
        if (frameRequest) cancelFrame(frameRequest);
      };
    },
    { scope: pageRef },
  );

  return (
    <main ref={pageRef} id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="NOCTRA home">
          NOCTRA
        </a>
        <span className="header-model">S1 / CONTINUUM</span>
        <a className="header-cta" href="#order">
          Reserve S1
        </a>
      </header>

      <section className="film-story" data-film-story>
        <div className="film-stage" aria-hidden="true">
          <video
            ref={filmRef}
            className="film-video"
            src={`${basePath}/media/noctra-s1-story-master.mp4`}
            poster={`${basePath}/media/scene-1-reveal.png`}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
          />
          <div className="film-grade" />
          <div className="film-vignette" />
          <div className="film-status">
            <span>NOCTRA S1</span>
            <i />
            <span>ONE CONTINUOUS FORM</span>
          </div>
        </div>

        <div className="story-flow">
          <article className="story-beat story-hero">
            <div className="hero-content">
              <p className="hero-kicker">Sculptural sound / 360° acoustic field</p>
              <h1 className="hero-title">NOCTRA</h1>
              <div className="hero-bottom">
                <p className="hero-tagline">Sound, given form.</p>
                <p className="hero-description">
                  A sculptural wireless speaker engineered for immersive,
                  room-filling sound.
                </p>
              </div>
            </div>
            <div className="scroll-cue">
              Scroll to transform <i />
            </div>
          </article>

          <article className="story-beat story-specs">
            <div className="beat-content specs-content">
              <div className="chapter-line" data-reveal>
                <span>01 / SOUND</span>
                <span>Built to disappear into the room.</span>
              </div>
              <h2 className="display-title" data-reveal>
                <span>ROOM-FILLING.</span>
                <span>FROM EVERY ANGLE.</span>
              </h2>
              <div className="specs-row">
                <div data-reveal>
                  <strong>24 HR</strong>
                  <span>Battery</span>
                </div>
                <div data-reveal>
                  <strong>360°</strong>
                  <span>Spatial Sound</span>
                </div>
                <div data-reveal>
                  <strong>IP67</strong>
                  <span>Water Resistance</span>
                </div>
              </div>
            </div>
          </article>

          <article className="story-beat story-statement story-dock">
            <div className="statement-copy" data-reveal>
              <p>02 / ACOUSTIC ALIGNMENT</p>
              <h2>
                <span>ENGINEERED</span>
                <span>TO BE FELT.</span>
              </h2>
            </div>
          </article>

          <article className="story-beat story-acoustics">
            <div className="beat-content acoustics-content">
              <div className="chapter-line" data-reveal>
                <span>02 / ACOUSTICS</span>
                <span>Precision below the surface.</span>
              </div>
              <div className="acoustics-grid">
                <h2 className="display-title" data-reveal>
                  <span>PRECISION</span>
                  <span>ACOUSTICS</span>
                </h2>
                <div className="precision-list">
                  <p data-reveal>
                    <span>01</span>Custom acoustic driver
                  </p>
                  <p data-reveal>
                    <span>02</span>Adaptive EQ
                  </p>
                  <p data-reveal>
                    <span>03</span>Low-distortion architecture
                  </p>
                </div>
              </div>
              <div className="materials-line" data-reveal>
                <span>ANODIZED ALUMINIUM</span>
                <span>PRECISION ACOUSTIC MESH</span>
                <span>SOFT-TOUCH CONTROLS</span>
              </div>
            </div>
          </article>

          <article className="story-beat story-statement story-emergence">
            <div className="statement-copy" data-reveal>
              <p>03 / BEYOND THE CHAMBER</p>
              <h2>
                <span>DESIGNED</span>
                <span>AROUND SOUND.</span>
              </h2>
            </div>
          </article>

          <article className="story-beat story-features">
            <div className="beat-content features-content">
              <div className="chapter-line" data-reveal>
                <span>03 / DETAILS</span>
                <span>Nothing added without purpose.</span>
              </div>
              <h2 className="display-title" data-reveal>
                <span>BEAUTY IN</span>
                <span>EVERY DETAIL.</span>
              </h2>
              <div className="features-editorial">
                <div data-reveal>
                  <small>01 / FINISH</small>
                  <h3>Obsidian Black</h3>
                  <p>
                    Matte anodized aluminium catches the light only at the
                    edge. A seamless mesh keeps the silhouette quiet.
                  </p>
                </div>
                <dl data-reveal>
                  <div>
                    <dt>Control</dt>
                    <dd>Soft-touch crown</dd>
                  </div>
                  <div>
                    <dt>Connection</dt>
                    <dd>Wi-Fi + Bluetooth</dd>
                  </div>
                  <div>
                    <dt>Listening</dt>
                    <dd>Adaptive room tuning</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>

          <article className="story-beat story-final" id="order">
            <div className="final-content" data-reveal>
              <p className="final-kicker">NOCTRA S1</p>
              <h2>Hear what you&apos;ve been missing.</h2>
              <p className="price">From $399</p>
              <div className="final-actions">
                <a className="button primary" href="#order">
                  Buy now
                </a>
                <a className="button secondary" href="#top">
                  Explore NOCTRA
                </a>
              </div>
            </div>
            <footer className="story-footer">
              <span>© 2026 NOCTRA</span>
            </footer>
          </article>
        </div>
      </section>
    </main>
  );
}
