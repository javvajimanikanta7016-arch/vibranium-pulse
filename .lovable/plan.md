# JARVIS Futuristic Assistant Frontend

## Overview
Build the full responsive JARVIS interface at `/`, centered on a state-driven animated Vibranium Atom and connected through a configurable client-side service to the existing Flask `POST /chat` endpoint.

## Implementation
- Establish a cinematic dark design system in `src/styles.css` with semantic navy, cyan, electric-blue, violet, glass, border, glow, and motion tokens; include reduced-motion fallbacks.
- Install and compose the AI Elements conversation, message, prompt-input, and shimmer primitives for the chat surface.
- Create reusable JARVIS components:
  - `VibraniumAtom` with idle, listening, thinking, and speaking animation modes using layered CSS transforms, elliptical orbits, particles, and energy waves.
  - `StatusIndicator`, responsive collapsible `Sidebar`, `ChatWindow`, `MessageBubble`, and `ChatInput`.
  - `MemoryPanel`, `LearningPanel`, `GoalsPanel`, `NotesPanel`, and `SettingsPanel` with compact domain-specific controls and cards.
- Add centralized UI state for navigation, messages, microphone activity, and JARVIS modes (`IDLE`, `LISTENING`, `THINKING`, `SPEAKING`).
- Add a small API service that reads `VITE_JARVIS_API_URL`, defaults to `http://127.0.0.1:5000`, posts `{ message }` to `/chat`, validates the reply, and surfaces connection errors in the transcript.
- Implement the requested flow: user message → thinking → backend reply → simulated speaking duration → smooth idle return. Microphone mode will be a visual interaction state only, ready for later real voice integration.
- Make notes add/search/delete work in current UI state without introducing a backend, since persistence was not requested.
- Add responsive desktop sidebar and mobile bottom navigation, preserving the atom as the visual focus and keeping the composer usable at narrow widths.
- Replace placeholder metadata with JARVIS-specific route metadata and load the selected futuristic typography through root head links.

## Validation
- Run lint and production build.
- Verify the live interface and key interactions in desktop and mobile-sized browser viewports, including message submission, error handling, state animation labels, navigation panels, notes controls, and absence of overlap.
