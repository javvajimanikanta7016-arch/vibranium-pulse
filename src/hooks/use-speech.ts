import { useCallback } from "react";

type SpeakOptions = {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
};

export function useSpeech() {
  const speak = useCallback(
    (
      text: string,
      options: SpeakOptions = {},
    ) => {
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

      window.speechSynthesis.speak(
        utterance,
      );
    },
    [],
  );

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
  }, []);

  return {
    speak,
    stop,
  };
}