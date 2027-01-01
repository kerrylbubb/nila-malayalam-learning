# Nila design notes

Product requirements and learning preferences for Nila.

## Learning experience

- Build a mobile-first PWA for English-speaking learners of Malayalam; introduce the script from the first lessons.
- Use an ocean-blue and sky-blue palette inspired by the name Nila.
- Keep lessons short and practical, with a clear learning path, review quizzes, streaks, XP, and progress saved on the learner's device.
- Rework the 16 lesson levels into a cumulative, corpus-informed progression through 100 common Malayalam words, with checkpoint quizzes that revisit earlier vocabulary.
- Use Malayalam script for answers when a question asks learners how to say something. Tapping a script answer plays it; learners confirm with **Select**.
- Let learners play the correct Malayalam answer after a mistake, and retry missed multiple-choice questions until they answer correctly.
- In introductory letter practice, typing is optional and never blocks moving on. Text entry checks characters, not handwriting.
- Put an ant (🐜) on every quiz and typing-practice page for reporting a problem, via a prefilled GitHub issue or copied details.
- No in-app keyboard. In typing practice, walk learners through Google's finger handwriting keyboard (Gboard).
- Use the label **Show Strokes** for licensed stroke-order guides. Malayalam double-consonant practice also offers **Hear it** and **Say it**.

## Audio and privacy

- Provide **Hear it** playback and a microphone-based speech-recognition check where supported. Treat recognition as an approximate transcript, not a pronunciation score.
- Keep Nila's conversation browser-only and intent-reactive; disclose topic limits and possible browser speech-service processing.
- Never claim to save recordings; explain that the browser may process microphone audio.
- Keep phrase audio complete and use a language-matched voice. Do not silently fall back to English speech.

## Tamil companion

- Keep a Tamil course at `/tamil/`, with an English interface and standard Tamil Nadu Tamil.
- Mirror shared Malayalam app improvements while keeping Tamil content, progress, and service-worker caches separate.
- Use browser Tamil speech when available; defer Tamil **Show Strokes** until appropriately licensed stroke data is available.

The Malayalam word selection is curated from the OpenSubtitles 2018 frequency list
in HermitDave's [FrequencyWords repository](https://github.com/hermitdave/FrequencyWords).
Because raw subtitle rankings contain fragments and spelling variants, the course
normalizes and selects useful learner forms instead of presenting a strict raw rank order.
