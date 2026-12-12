export const THEME_KEY = "hisyam.theme.v1";

/** Runs before paint: a saved choice wins, otherwise the system setting. */
export const THEME_BOOTSTRAP = `try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark')t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;
