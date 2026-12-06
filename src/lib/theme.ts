/**
 * Runs in <head> before the first paint: sets the theme (saved choice, else the system setting; see ThemeToggle)
 * and marks repeat loads in this visit so the launch screen is skipped (see IntroLoader).
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t);if(sessionStorage.getItem("intro"))document.documentElement.dataset.intro="seen"}catch(e){}})()`;
