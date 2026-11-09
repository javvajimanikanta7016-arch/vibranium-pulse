import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

type SpeechRecognitionResultEvent = Event & {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
};

type SpeechRecognitionErrorEvent = Event & {
  error: string;
  message?: string;
};

type SpeechRecognitionInstance = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;

  start(): void;
  stop(): void;
  abort(): void;

  onstart: (() => void) | null;
  onresult:
    | ((event: SpeechRecognitionResultEvent) => void)
    | null;
  onerror:
    | ((event: SpeechRecognitionErrorEvent) => void)
    | null;
  onend: (() => void) | null;
  onnomatch: (() => void) | null;
};

type SpeechRecognitionConstructor =
  new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

type UseVoiceOptions = {
  onTranscript: (text: string) => void;
  enabled?: boolean;
};

export function useVoice({
  onTranscript,
  enabled = true,
}: UseVoiceOptions) {
  const recognitionRef =
    useRef<SpeechRecognitionInstance | null>(null);

  const [listening, setListening] =
    useState(false);

  const [supported, setSupported] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const startListening =
    useCallback(async () => {
      console.log("[Voice] Start requested.");

      setError(null);

      if (!enabled) {
        setError("Microphone input is disabled in Settings.");
        return;
      }

      // --------------------------------------------
      // Check browser speech recognition support
      // --------------------------------------------

      const Recognition =
        window.SpeechRecognition ??
        window.webkitSpeechRecognition;

      if (!Recognition) {
        console.error(
          "[Voice] SpeechRecognition API unavailable.",
        );

        setSupported(false);

        setError(
          "Speech recognition is not available in this browser.",
        );

        return;
      }

      // --------------------------------------------
      // Explicitly request microphone permission
      // --------------------------------------------

      if (!navigator.mediaDevices?.getUserMedia) {
        console.error(
          "[Voice] getUserMedia is unavailable.",
        );

        setError(
          "Browser microphone access is unavailable.",
        );

        return;
      }

      try {
        console.log(
          "[Voice] Requesting microphone permission...",
        );

        const stream =
          await navigator.mediaDevices.getUserMedia({
            audio: true,
          });

        console.log(
          "[Voice] Microphone permission granted.",
        );

        // We only needed the permission check.
        // SpeechRecognition will access the microphone itself.
        stream.getTracks().forEach(
          (track) => track.stop(),
        );

      } catch (error) {
        console.error(
          "[Voice] Microphone permission failed:",
          error,
        );

        if (
          error instanceof DOMException &&
          error.name === "NotAllowedError"
        ) {
          setError(
            "Microphone permission was denied.",
          );
        } else if (
          error instanceof DOMException &&
          error.name === "NotFoundError"
        ) {
          setError(
            "No microphone was found.",
          );
        } else {
          setError(
            "Unable to access the microphone.",
          );
        }

        return;
      }

      // --------------------------------------------
      // Stop any existing recognition
      // --------------------------------------------

      try {
        recognitionRef.current?.abort();
      } catch {
        // Nothing to do.
      }

      // --------------------------------------------
      // Create recognition instance
      // --------------------------------------------

      const recognition =
        new Recognition();

      recognition.lang =
        "en-US";

      recognition.interimResults =
        false;

      recognition.continuous =
        false;


      // --------------------------------------------
      // Recognition started
      // --------------------------------------------

      recognition.onstart = () => {
        console.log(
          "[Voice] Recognition started.",
        );

        setListening(true);
        setError(null);
      };


      // --------------------------------------------
      // Speech result
      // --------------------------------------------

      recognition.onresult =
        (event) => {
          const transcript =
            event.results?.[0]?.[0]
              ?.transcript
              ?.trim();

          console.log(
            "[Voice] Recognition result:",
            transcript,
          );

          if (transcript) {
            onTranscript(
              transcript,
            );
          }
        };


      // --------------------------------------------
      // Recognition error
      // --------------------------------------------

      recognition.onerror =
        (event) => {
          console.error(
            "[Voice] Recognition error:",
            event.error,
            event.message ?? "",
          );

          setListening(false);

          switch (event.error) {
            case "not-allowed":
              setError(
                "Microphone permission was denied.",
              );
              break;

            case "audio-capture":
              setError(
                "The microphone could not be accessed.",
              );
              break;

            case "no-speech":
              setError(
                "No speech was detected.",
              );
              break;

            case "network":
              setError(
                "Speech recognition requires a network connection.",
              );
              break;

            case "language-not-supported":
              setError(
                "The selected speech language is not supported.",
              );
              break;

            default:
              setError(
                `Voice recognition error: ${event.error}`,
              );
          }
        };


      // --------------------------------------------
      // Recognition finished
      // --------------------------------------------

      recognition.onend = () => {
        console.log(
          "[Voice] Recognition ended.",
        );

        setListening(false);
        recognitionRef.current =
          null;
      };


      // --------------------------------------------
      // No matching speech
      // --------------------------------------------

      recognition.onnomatch = () => {
        console.log(
          "[Voice] No speech match.",
        );

        setListening(false);

        setError(
          "I couldn't understand that.",
        );
      };


      recognitionRef.current =
        recognition;


      // --------------------------------------------
      // Start recognition
      // --------------------------------------------

      try {
        console.log(
          "[Voice] Calling recognition.start()...",
        );

        recognition.start();

      } catch (error) {
        console.error(
          "[Voice] recognition.start() failed:",
          error,
        );

        setListening(false);
        recognitionRef.current =
          null;

        setError(
          error instanceof Error
            ? error.message
            : "Unable to start speech recognition.",
        );
      }

    }, [enabled, onTranscript]);


  // ================================================
  // STOP
  // ================================================

  const stopListening =
    useCallback(() => {
      console.log(
        "[Voice] Stop requested.",
      );

      try {
        recognitionRef.current?.stop();
      } catch (error) {
        console.error(
          "[Voice] Stop failed:",
          error,
        );
      }

      recognitionRef.current =
        null;

      setListening(false);

    }, []);
    useEffect(() => {
      if (!enabled) {
        stopListening();
      }
    }, [enabled, stopListening]);


  return {
    listening,
    supported,
    error,
    startListening,
    stopListening,
  };
}