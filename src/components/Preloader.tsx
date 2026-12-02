import { profile } from '@/data/profile';

/**
 * First-visit loading screen. Everything here is driven by CSS keyframes in
 * globals.css, so it lifts on schedule even if JavaScript is slow or fails.
 * It never captures pointer events, and it is removed entirely for
 * reduced-motion users and repeat visits in the same tab.
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true" data-testid="preloader">
      <p className="preloader-brand">
        {profile.name.brand}
        <span className="preloader-dot">.</span>
      </p>
      <div className="preloader-track">
        <span className="preloader-bar" />
      </div>
    </div>
  );
}

/**
 * Runs before first paint. Marks the document so CSS can skip the preloader
 * when the intro already played in this tab or the user prefers less motion.
 */
export const introScript = `(function(){try{var d=document.documentElement;var k='intro-played';var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce||sessionStorage.getItem(k)==='1'){d.setAttribute('data-intro','skip');}else{sessionStorage.setItem(k,'1');}}catch(e){}})();`;
