# Kids Mania (YouTube channel "KidsEntertainment" / Kids Mania) — from 30 Dec 2026
- Folder prefix: episodes/kmNN. YouTube ONLY (no Facebook/Instagram page yet). Never post other brands here, never post kids videos on other brands.
- Format: English learning shorts for toddlers: ABC (3 letters per episode, in order), numbers (counting), colours, shapes. 25-40 s.
- Voice: episodes/kmNN/voice.json {"voice":"Leda","style":"Warm, cheerful, gentle female teacher..."} (tools/tts.py reads it).
- Everything original: own simple canvas drawings (fruit, ball, animals), no existing characters, songs, melodies or brands. Nothing scary, no ads, no "buy", no links, no personal data requests.
- YouTube upload: Audience = "Yes, it's made for kids". Title like "Learn ABC: A B C | Apple Ball Cat | Kids Mania #shorts". Description: short, simple, no external links.
- Slots: 11:00 and 17:00 IST like the other brands.
- Order: km01 ABC (A-C), km02 Numbers 1-5, km03 Colours (red, blue, yellow), km04 ABC (D-F), km05 Shapes, km06 Numbers 6-10, km07 Colours (green, orange, purple), km08 ABC (G-I), then keep rotating letters/numbers/colours/shapes.

## Notes
- voice.json needs "max_per_word": 1.0 (slow kids voice, otherwise the voice length check fails).
- Keep big labels at y <= 1300; subtitles sit around y 1390-1480.
- km01, km02 done and scheduled. Next: km03 Colours.
