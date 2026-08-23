# Vibranium Core

Build a futuristic AI assistant web frontend called JARVIS.

IMPORTANT:

This is NOT a generic chatbot UI and NOT a generic glowing orb.

The central visual identity of JARVIS must be a futuristic "Vibranium Atom" — an advanced sci-fi atomic core inspired by the visual language of high-tech Marvel-style interfaces, but do NOT copy any copyrighted Marvel/JARVIS interface directly.

==================================================

CORE VISUAL — VIBRANIUM ATOM

==================================================

Place a large animated Vibranium Atom/Core at the center of the main screen.

The atom should look like:

- A small glowing blue/cyan energy core in the center.

- Several thin elliptical electron/orbit rings surrounding the core.

- The rings should have subtle 3D depth.

- Small energy particles should travel around the orbital paths.

- The entire structure should feel like an extremely advanced energy reactor / atom.

- Use electric blue, cyan, deep navy and subtle violet highlights.

- Dark futuristic background.

- Glassmorphism and subtle neon lighting.

- No cartoon styling.

- No generic chatbot robot icon.

- No normal circular chatbot avatar.

The atom should feel like the "heart" of JARVIS.

==================================================

VIBRANIUM ATOM ANIMATION STATES

==================================================

The atom must have different animation states.

1. IDLE

When JARVIS is doing nothing:

- Slow breathing animation.

- Core gently expands and contracts.

- Orbit rings move extremely slowly.

- Particles move calmly.

- Very subtle glow.

- Animation should feel alive but not distracting.

2. LISTENING

When JARVIS is listening to the microphone:

- Core becomes brighter.

- Orbit rings accelerate slightly.

- Energy particles become more active.

- Subtle radial waves should appear.

- The UI should clearly communicate:

  "Listening..."

3. THINKING

When JARVIS is processing a request:

- Core becomes more energetic.

- Orbit rings rotate faster.

- Particles accelerate.

- Small pulses travel through the orbital rings.

- Display:

  "Thinking..."

4. SPEAKING

This is the MOST IMPORTANT animation.

When JARVIS speaks:

- The Vibranium Atom should perform a breathing/pulsing animation synchronized with speech activity.

- Core expands and contracts smoothly.

- Glow intensity increases and decreases.

- Orbit rings subtly expand and contract.

- Energy particles become more energetic.

- Add subtle concentric energy waves around the atom.

- The effect should feel like the atom is "breathing".

- Avoid excessive flashing.

- The animation must remain elegant and cinematic.

Display:

"JARVIS is speaking..."

When speech ends:

Speaking animation smoothly transitions back to IDLE.

==================================================

MAIN SCREEN

==================================================

Create a premium futuristic dashboard.

Top:

JARVIS

Small status indicator:

● ONLINE

Center:

Large Vibranium Atom

Below it:

Dynamic status text:

"Ready"

Possible states:

"Listening..."

"Thinking..."

"Speaking..."

"Ready"

Below that:

A clean conversation area.

Example:

YOU

What is inheritance?

JARVIS

Inheritance allows one class to reuse the attributes and methods of another class...

The conversation should appear as elegant futuristic message cards.

Do NOT make it look like a typical ChatGPT clone.

==================================================

CHAT INPUT

==================================================

At the bottom create a large futuristic input bar.

Placeholder:

"Talk to JARVIS..."

Include:

- Text input

- Send button

- Microphone button

Microphone button should have a subtle animated glow when active.

Pressing Enter should send the message.

==================================================

SIDEBAR

==================================================

Create a collapsible futuristic sidebar.

Items:

HOME

CHAT

MEMORY

LEARNING

GOALS

NOTES

SETTINGS

Each section should have a clean minimal icon.

The sidebar should not overwhelm the main screen.

==================================================

MEMORY PAGE

==================================================

Create a UI where the user can view information JARVIS remembers.

Categories:

Identity

Goals

Interests

Learning

Communication

Behavior

Growth

Use clean cards.

Example:

Communication

Preferred feedback:

Use examples

Goals

Become an exceptional software engineer

Do NOT expose sensitive/internal implementation details.

==================================================

LEARNING PAGE

==================================================

Create a futuristic learning dashboard.

Show:

Current Subject

Current Lesson

Progress

Completed Lessons

Next Lesson

Example:

Python

Inheritance

Progress: 35%

Next:

Polymorphism

The UI should visually match the main JARVIS interface.

==================================================

GOALS PAGE

==================================================

Display:

Long-term goals

Short-term goals

Achievements

Milestones

Use futuristic cards and progress indicators.

==================================================

NOTES PAGE

==================================================

Allow users to:

- View notes

- Search notes

- Add notes

- Delete notes

==================================================

SETTINGS

==================================================

Include:

Voice

Appearance

Notifications

Microphone

Theme

JARVIS behavior

Use toggle switches and clean controls.

==================================================

RESPONSIVE DESIGN

==================================================

The entire application must work beautifully on:

- Desktop

- Laptop

- Tablet

- Mobile

On mobile:

- Sidebar becomes a bottom navigation or hamburger menu.

- Vibranium Atom remains the main visual focus.

- Chat area becomes full width.

- Input controls remain easy to use.

- Animations must remain performant.

==================================================

BACKEND API

==================================================

The frontend must be designed to connect to an existing Python Flask backend.

The backend currently exposes:

POST /chat

Request:

{

  "message": "What is inheritance?"

}

Response:

{

  "reply": "..."

}

Do NOT replace or recreate the Python backend.

Do NOT implement the Jarvis intelligence in the frontend.

The frontend is only the user interface.

Create a clean API service layer so the Flask backend URL can easily be changed later.

For development, use a configurable API base URL such as:

http://127.0.0.1:5000

==================================================

CHAT FLOW

==================================================

When the user sends:

"What is inheritance?"

Frontend should:

1. Display the user's message.

2. Change atom state to THINKING.

3. Send POST /chat.

4. Wait for response.

5. Display Jarvis response.

6. Change atom state to SPEAKING.

7. After speech/activity ends, return to IDLE.

For now, if real voice integration is not available, simulate the SPEAKING state using the response display animation.

Keep the state system modular so real speech synchronization can be added later.

==================================================

TECHNICAL REQUIREMENTS

==================================================

Use:

- React

- TypeScript

- Tailwind CSS

- Modern component architecture

- Reusable components

- Clean folder structure

- Responsive design

- Smooth CSS animations

- GPU-friendly animations where possible

Create reusable components such as:

VibraniumAtom

ChatWindow

MessageBubble

ChatInput

StatusIndicator

Sidebar

MemoryPanel

LearningPanel

GoalsPanel

NotesPanel

SettingsPanel

Create a centralized JARVIS state system:

IDLE

LISTENING

THINKING

SPEAKING

The VibraniumAtom component must react to these states.

==================================================

VISUAL STYLE

==================================================

Overall aesthetic:

- Dark futuristic interface

- Deep navy/black background

- Electric blue/cyan energy

- Subtle violet accents

- Glass panels

- Thin glowing borders

- Soft shadows

- Minimal typography

- Cinematic lighting

- High-tech laboratory / advanced AI aesthetic

Avoid:

- Cartoon UI

- Generic chatbot avatars

- Excessive neon

- Excessive gradients

- Clutter

- Huge text everywhere

- Generic dashboard templates

- Copying an existing Marvel interface

The interface should feel like:

"An advanced personal AI system running inside a futuristic computer."

==================================================

FINAL EXPERIENCE

==================================================

The first screen should immediately communicate:

JARVIS is alive.

The Vibranium Atom is the visual representation of JARVIS's intelligence.

It should breathe when idle.

It should become active when listening.

It should accelerate while thinking.

It should breathe/pulse intensely but elegantly while JARVIS speaks.

The user should feel like they are interacting with an actual futuristic AI system rather than a normal website.

Prioritize the Vibranium Atom animation and the main interaction experience above secondary dashboard features.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b046fc5c-b717-42e7-b8cd-c214c2df5298).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
