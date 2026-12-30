# Learnova
Learn one idea, explain it, then check it tomorrow.

[Open the study room](https://codewithyash28.github.io/Learnova/)

## Try it
Move the Moon to change the visible illuminated fraction. Predict the next phase. Select Explain it, take the check and try a different question the next day. Switch between English, Hindi and Hinglish above the lesson.

The six short lessons cover phases, fractions, average speed, molecules, photosynthesis and historical evidence. Use the search to match topics. Study notes supports pasted text or UTF-8 .txt files up to 40 KB. Search results show sentence numbers. Flashcards use sentence completion. Teachers can print a question sheet.

## Run and check
Open index.html directly or serve the root with a static server. No build or dependencies required. Run node tests.cjs for logic smoke tests with a minimal DOM stub. This does not test live Supabase or browser rendering.

## Design decisions
- Inline SVG keeps diagrams readable offline. In the Moon model, phase index p maps to angle p�/4. The visible illuminated fraction is (1 - cos(angle))/2. The diagram simplifies the orbit and ignores eclipses.
- A guided retry leaves the first result unchanged. After 24 hours a second question unlocks. Follow-up questions are distinct from the practice test. Results describe the last 36 responses. This is a study aid, not a validated measure of long-term learning.
- Notes are held in memory. Text-to-speech depends on browser voices and may use a network service. Avoid private content. Local history is per browser, including on shared devices. Clear it in My progress.
- Email authentication uses Supabase Auth. Only the public client key belongs in this app. Set the Supabase site URL to the deployed site for email confirmation. Sessions are memory-only. Saving replaces the snapshot in profile metadata with a maximum of 36 topic IDs, activity types, correctness flags and timestamps plus aggregate counts. Notes and typed text are excluded. Guest history stays on the browser, separate from accounts. Signing out clears account activity from app memory. Save before refreshing or closing. Concurrent edits on other devices are not merged. This is self-reported, never an access control or a verified grade. No custom database table is required for this version.
- Free to use. No analytics, paid tier or ad integrations.

## Scope and disclosure
Originally started during Cosmo Hacks. This is a public beta. Use sample content while account recovery, live multi-user testing and the privacy review are pending. ChatGPT/Codex assisted with concept development, educational examples, translations, implementation, SVG diagrams, tests and documentation. The app uses written lessons, local search and deterministic checks. It does not call a generative model. This version develops the Learnova Motion prototype from this build period. Earlier study app ideas influenced planning. No third-party course assets or endorsement claims are included.

## Study room update
Today's plan selects up to three topics, putting due reviews before missed practice and new lessons. The fraction and motion labs use sliders and check a target. In Study notes, Test me makes up to ten missing-word questions from your own sentences. Answers use exact text matching and display the original sentence. Notes and note quiz scores are temporary and excluded from account sync. The Pro release is free.

