export const setKeys = (signal: AbortSignal) => {
  const keys = new Set<string>();
  const justPressed = new Set<string>();

  const handleKeyDown = (event: KeyboardEvent) => {
    const key = event.key.toLowerCase();

    if (!keys.has(key)) {
      justPressed.add(key);
    }

    keys.add(key);
  };

  const handleKeyUp = (event: KeyboardEvent) => {
    const key = event.key.toLowerCase();

    keys.delete(key);
  };

  window.addEventListener("keydown", handleKeyDown, { signal });
  window.addEventListener("keyup", handleKeyUp, { signal });

  window.addEventListener("blur", () => keys.clear(), { signal });

  return { keys, justPressed };
};
