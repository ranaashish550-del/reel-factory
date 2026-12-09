# Reel Factory

Makes Rupee to Pip reels in the cloud.

* `episodes/NN/script.txt` – the voiceover, one paragraph per scene (blank line between paragraphs).
* `episodes/NN/ep.js` – the scenes; `window.SEGS` has one entry per paragraph.
* Push a change under `episodes/` (or use **Actions → make-reel → Run workflow**) and GitHub makes the voice
  with Gemini TTS (voice Charon), renders the video and publishes it at
  `https://github.com/ranaashish550-del/reel-factory/releases/download/epNN/episode-NN.mp4`.
* Needs one secret: **Settings → Secrets and variables → Actions → New repository secret**, name `GEMINI_API_KEY`.

Content is education only: no signals, no profit promises, no broker links.
