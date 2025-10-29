import { useState, useEffect } from "react";

// SSR-safe localStorage hook.
// Important: do NOT read window.localStorage during initial render because
// that can produce a different HTML on the client vs server and causes
// hydration mismatches. Instead, initialize with the provided value and
// read the persisted value on mount.
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(initialValue);
  const [initialized, setInitialized] = useState(false);

  // Read from localStorage on the client only, after mount.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setState(JSON.parse(item) as T);
      }
    } catch (err) {
      // ignore parse errors
    } finally {
      setInitialized(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Write to localStorage when state changes (after initialization)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!initialized) return; // avoid writing initialValue on first render
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (err) {
      // ignore write errors
    }
  }, [key, state, initialized]);

  return [state, setState] as const;

  // On mount, read any persisted value and apply it. This runs after
  // hydration on the client so it won't change the server-rendered HTML
  // used for the first paint.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setState(JSON.parse(item) as T);
      }
    } catch (err) {
      // ignore parse errors
    }
    // only run on mount/key change
  }, [key]);

  // Persist whenever the state changes.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (err) {
      // ignore write errors in tests
    }
  }, [key, state]);

  return [state, setState] as const;
}
