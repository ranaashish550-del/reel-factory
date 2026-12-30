# Auto-posting system (no Buffer) — from 30 Dec 2026

Buffer is NOT used any more. Never create, edit or delete Buffer posts.

## Schedule (Ashish, 30 Dec 2026)
Every brand posts 2 shorts a day, at **11:00** and **17:00 IST**, on its own Facebook, Instagram and YouTube.
Never post one brand's video on another brand's channel.

| Brand | Folder prefix | Facebook page | Instagram | YouTube channel |
|---|---|---|---|---|
| Rupee to Pip | episodes/NN (21, 22, …) | RupeetoPip | connect in Meta Business Suite first | Rupee to Pip |
| Nifty Graph | episodes/mgaNN | NiftyGraph | connect in Meta Business Suite first | Nifty Graph |
| Tiny Team AI | episodes/ttaNN | Tinyteamai | Instagram later | Tiny Team AI |

## Pipeline
1. **Daily maker (cloud, 05:30 IST, laptop off):** writes the next day's episodes so that each brand has at
   least 2 unscheduled, rendered episodes waiting (script.txt, ep.js, meta.json), following RULES.md and the
   style of the latest episodes of that brand. Pushes to main. GitHub Actions (make-reel.yml) makes the voice
   (Gemini TTS, Charon) and video, and publishes
   `https://github.com/ranaashish550-del/reel-factory/releases/download/<release>/episode-<id>.mp4`.
   The repo is public, so Actions minutes are free.
2. **Daily scheduler (Ashish's laptop, 10:30 IST):** for each brand takes the next 2 rendered, unscheduled
   episodes, schedules them for today 11:00 and 17:00 (if 11:00 has passed, use 17:00 today and 11:00 tomorrow),
   then sets the flags in meta.json and pushes.

## meta.json fields
`title` (YouTube title), `caption`, `slot` (ISO time, IST), `scheduled_fb`, `scheduled_ig`, `scheduled_yt` (true once done).
Old field `scheduled` (Buffer era) is ignored.

## How to schedule a reel in Meta Business Suite (Chrome)
1. Download the release mp4 and shrink it below 3.8 MB (Chrome upload limit for the agent):
   `B = int((3.5*8*1024*1024/duration - 100000)/1000)` kbps; two-pass libx264 720x1280, `-preset slow`, AAC 96k, `+faststart`.
2. Open the composer directly for the page (no profile switch needed):
   RupeetoPip `https://business.facebook.com/latest/reels_composer?asset_id=1503697556157849`,
   NiftyGraph `...?asset_id=1554608121064853`, Tinyteamai `...?asset_id=1547427941788129` (switch Facebook to the Tinyteamai profile first). YouTube TinyTeamAI channel id UC1ue6Ezp9sh52SQjliJ2QRg.
   Check "Post to" shows the right page (and its Instagram, once connected; tick both).
3. The "Add video" button opens a native picker. Before clicking it, run this in the page so the file box stays
   in the page instead: patch `HTMLInputElement.prototype.click` (and `showPicker`) so that for `type=file` it
   appends the input to `document.body` and returns. Then click "Add video", find the `file-input`, and
   upload the shrunk mp4 to it.
4. Title = meta.title without "#shorts"; Description = meta.caption. Next → Next.
5. Scheduling options → Schedule → set date, hours (focus the "hours" spinbutton, ArrowUp/ArrowDown) and
   minutes (type). Confirm with the aria values, then click Schedule. A "Reel scheduled" box confirms.

## YouTube Studio (tested 30 Dec 2026)
1. Never open a channel URL directly (gives 'no permission'). studio.youtube.com → avatar (top right) → Switch account → pick the brand's channel (RupeetoPip, Niftygraph,
   TinyTeamAI; KidsEntertainment is Kids Mania, never use it for these brands).
2. Upload icon (top right) → the dialog has a hidden file-input already (no trick needed) → file_upload the shrunk mp4.
3. Title box: select all, type meta.title (keep "#shorts"). Description box: meta.caption.
   Scroll to "No, it's not made for kids" and select it.
4. Click the "Visibility" tab directly → expand "Schedule" → date: click the date, type into "Enter date" like
   "Dec 30, 2026" + Enter → time: click the time box and pick the option from the list ("11:00 AM" / "5:00 PM").
   Time zone default is GMT+0530. Click Schedule; a "Video scheduled" box confirms with the exact date and time.

## Tested
30 Dec 2026: mga21 (S2 Case 01) FB + YT 30 Dec 17:00; Ep 22 FB + YT 31 Dec 11:00. Meta date: click the date box and pick the day in the calendar.
30 Dec 2026: Episode 21 also scheduled on the RupeetoPip YouTube channel for 30 Dec 17:00.
30 Dec 2026: Episode 21 (RTP) scheduled on the RupeetoPip Facebook page for 30 Dec 17:00 via Meta Business Suite.

- tta21 FB (Tinyteamai) + YT (TinyTeamAI) scheduled 30 Dec 17:00. YouTube may show a 'still checking' notice; press Got it and the schedule still saves.
- km01 YT (KidsEntertainment, made for kids) 30 Dec 17:00; km02 YT 31 Dec 11:00.
