import { useLayoutEffect, useState } from 'react';

function readPreference(key, fallback, alternative) {
  try {
    return localStorage.getItem(key) === alternative ? alternative : fallback;
  } catch {
    return fallback;
  }
}

export default function usePreferences() {
  const [language, setLanguage] = useState(() => readPreference('nancore.language', 'en', 'es'));
  const [theme, setTheme] = useState(() => readPreference('nancore.theme', 'dark', 'light'));

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dataset.theme = root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
    try {
      localStorage.setItem('nancore.language', language);
      localStorage.setItem('nancore.theme', theme);
    } catch {
      // Storage may be disabled. Keep the current page usable.
    }
  }, [language, theme]);

  useLayoutEffect(() => {
    function restore(event) {
      if (!event.persisted) return;
      setLanguage(readPreference('nancore.language', 'en', 'es'));
      setTheme(readPreference('nancore.theme', 'dark', 'light'));
    }
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, []);

  return { language, setLanguage, theme, setTheme };
}
