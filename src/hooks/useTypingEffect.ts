"use client";

import { useEffect, useState } from "react";

export function useTypingEffect(
  text: string,
  active: boolean,
  speedMs = 28,
) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!active) {
      setDisplayed("");
      return;
    }

    setDisplayed("");
    let index = 0;
    const id = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) window.clearInterval(id);
    }, speedMs);

    return () => window.clearInterval(id);
  }, [text, active, speedMs]);

  return displayed;
}
