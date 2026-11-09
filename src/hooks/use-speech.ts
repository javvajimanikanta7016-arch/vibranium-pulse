import { useCallback, useEffect } from "react";

type SpeakOptions = {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
};

type UseSpeechOptions = {
  enabled?: boolean;
};

export function useSpeech({
  enabled = true,
}: UseSpeechOptions = {}) {
  useEffect(() => {
    if (!enabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [enabled]);

  const speak = useCallback(
    (
      text: string,
      options: SpeakOptions = {},
    ) => {
      if (!enabled) {
        // Speech is disabled, so don't leave the UI busy.
        options.onEnd?.();
        return;
      }

      if (!("speechSynthesis" in window)) {
        options.onError?.();
        return;
      }

      window.speechSynthesis.cancel();

      const utterance =
        new SpeechSynthesisUtterance(text);

      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => {
        options.onStart?.();
      };

      utterance.onend = () => {
        options.onEnd?.();
      };

      utterance.onerror = () => {
        options.onError?.();
      };

      window.speechSynthesis.speak(utterance);
    },
    [enabled],
  );

  const stop = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return {
    speak,
    stop,
  };
}