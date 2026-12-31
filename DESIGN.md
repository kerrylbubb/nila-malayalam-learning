# Nila design notes

Product requirements and learning preferences for Nila.

## Learning experience

- Build a mobile-first PWA for English-speaking learners of Malayalam; introduce the script from the first lessons.
- Keep lessons short and practical, with a clear learning path, review quizzes, streaks, XP, and progress saved on the learner's device.
- Use Malayalam script for answers when a question asks learners how to say something. Tapping a script answer plays it; learners confirm with **Select**.
- In introductory letter practice, typing is optional and never blocks moving on. Text entry checks characters, not handwriting.
- Use the label **Show Strokes** for licensed stroke-order guides. Malayalam double-consonant practice also offers **Hear it** and **Say it**.

## Audio and privacy

- Provide **Hear it** playback and a microphone-based speech-recognition check where supported. Treat recognition as an approximate transcript, not a pronunciation score.
- Never claim to save recordings; explain that the browser may process microphone audio.
- Keep phrase audio complete and use a language-matched voice. Do not silently fall back to English speech.

## Tamil companion

- Keep a Tamil course at `/tamil/`, with an English interface and standard Tamil Nadu Tamil.
- Mirror shared Malayalam app improvements while keeping Tamil content, progress, and service-worker caches separate.
- Use browser Tamil speech when available; defer Tamil **Show Strokes** until appropriately licensed stroke data is available.
