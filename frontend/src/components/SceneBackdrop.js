import { createContext, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DESKTOP_QUERY = "(min-width: 1024px) and (min-aspect-ratio: 1/1)";
const preloaded = new Map();
const shown = new Set();
const SceneContext = createContext(null);

/**
 * Owns the full-screen scene behind game pages. Lives in the game shell, outside the animated
 * page container, so a tab switch crossfades the art instead of re-animating it with the page.
 */
export function SceneHost({ children, offsetClassName = "lg:left-64" }) {
  const [scene, setScene] = useState(null);
  return (
    <SceneContext.Provider value={setScene}>
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 -z-10 ${offsetClassName}`}>
        <AnimatePresence initial={false}>
          {scene && (
            <motion.div
              key={scene.art.phone}
              className="absolute inset-0"
              initial={{ opacity: 0, zIndex: 1 }}
              animate={{ opacity: 1, zIndex: 1 }}
              exit={{ opacity: 0, zIndex: 0, transition: { delay: 0.2, duration: 0.2, zIndex: { duration: 0 } } }}
              transition={{ duration: 0.2 }}
            >
              <SceneBackdrop art={scene.art} testId={scene.testId} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {children}
    </SceneContext.Provider>
  );
}

/** Ask the game shell to show `art` behind the current page. Clears it when the page unmounts. */
export function useScene(art, testId = "scene-backdrop") {
  const setScene = useContext(SceneContext);
  useEffect(() => {
    if (!setScene || !art) return undefined;
    setScene({ art, testId });
    return () => setScene(null);
  }, [setScene, art, testId]);
}

/**
 * One scene layer. A 24px placeholder paints at once; the full image fades in once it has loaded.
 * `art` is `{ phone, phoneLqip, desktop, desktopLqip }`.
 */
export function SceneBackdrop({ art, testId = "scene-backdrop" }) {
  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(() => isPreloaded(pickSrc(art)));

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setIsLoaded(true);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#E9DAB4]" data-testid={testId}>
      <div className="scene-lqip absolute inset-0 scale-110 blur-md" style={lqipStyle(art)} />
      <picture>
        <source media={DESKTOP_QUERY} srcSet={art.desktop} />
        <img
          ref={imgRef}
          src={art.phone}
          alt=""
          decoding="async"
          fetchpriority="high"
          onLoad={(event) => {
            shown.add(event.currentTarget.currentSrc);
            setIsLoaded(true);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          data-testid={`${testId}-img`}
        />
      </picture>
    </div>
  );
}

/** Warm the browser cache with the variant this screen would pick. Safe to call repeatedly. */
export function preloadScene(art) {
  if (!art || typeof window === "undefined") return;
  preloadImage(pickSrc(art));
}

export function preloadImage(src) {
  if (!src || typeof window === "undefined" || preloaded.has(src)) return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  img.decode?.().catch(() => {});
  preloaded.set(src, img);
}

function pickSrc(art) {
  if (typeof window === "undefined") return art.phone;
  return window.matchMedia?.(DESKTOP_QUERY).matches ? art.desktop : art.phone;
}

function isPreloaded(src) {
  if (!src || typeof window === "undefined") return false;
  if (shown.has(new URL(src, window.location.href).href)) return true;
  const img = preloaded.get(src);
  return Boolean(img?.complete && img.naturalWidth > 0);
}

function lqipStyle(art) {
  return { "--lqip-phone": `url(${art.phoneLqip})`, "--lqip-desktop": `url(${art.desktopLqip})` };
}
