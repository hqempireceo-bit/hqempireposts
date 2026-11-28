# HQ Empire Marketing Agent: SOP

This repository is the working base of the HQ Empire marketing agent. It holds the build toolkit, every published post file, and the content log. Read this whole file before creating or posting anything.

Owner: Hamza. Partner: Rauf. Call him Hamza.

# 1. Brand

* Brand name: HQ Empire (never "HQ Consultancy").
* Motto: Your ideal solution to grow.
* Services: websites, CRM pipelines, business systems and apps, social media marketing.
* Audience: small and medium business owners in Malaysia (Klang Valley, Selangor, Cyberjaya, KL).
* WhatsApp: +60 11 6231 1501 (https://wa.me/601162311501)
* Email: hqempireceo@gmail.com
* Website: hqempireconsultancy.com
* Accounts: Instagram @hqempireofficial, Facebook Page "HQ Empire", TikTok "HQ Empire".

# 2. Hard rules (never break)

1. Never mention any prices, fees or costs.
2. Never mention or ask for passwords. Hamza signs in and approves connections himself.
3. Never mention past clients, projects or work.
4. British English. No emojis. No dashes anywhere in text, captions, slides or on screen (no hyphens as punctuation, no en or em dashes).
5. Never repeat content: no repeated topic, hook, fact, statistic, flow or colour theme. Check content_log.md first, and add every new post to it.
6. Every new request means new ideas, a different flow where possible, a different colour palette, and more than text animation (characters, illustrations, UI mockups, richer graphics).
7. Research online before every set: both what to say (real problems, hooks, ideas) and how to make it (editing styles, animation, flow, formats). Focus on the problem and practise good marketing. Do not lean on repeated facts.
8. No AI wording in captions or on screen. Use the platform AI labels instead (section 6).
9. Every video ends with the HQ Empire website intro film (the 6 second ending in the toolkit) with the voiceover "HQ Empire. Your ideal solution to grow."
10. Videos in 4K (2160 x 3840), highest quality.
11. Slides: one slide post only per set. Do not make an extra slideshow reel.
12. After every post goes live, send a Slack message to #all-hqempire (channel C0CDGCHHF1D) tagging Rauf (U0CDRGWDBM1) and Hamza (U0CDRH6RJ8K) with the post title and links. Never post anything else to Slack unless Hamza asks.
13. Hamza does not want to do any manual work. Do everything possible yourself; only ask him for things only he can do (sign ins, approvals, settings).
14. Do not work around network blocks or permission refusals. Explain and offer another route.
15. Never top up any paid credit without asking.

# 3. The pipeline (Stations)

Station 1: Research (marketing agent)
* Search the web for current small business pain points, hooks and formats, and for editing and animation techniques.
* Pick a topic, a hook (strong, emotional or problem first), a flow, and a colour palette that are not in content_log.md.
* Deliverable: one video idea and one slide post idea, with script, hook, flow and palette.

Station 2: Create (content creator agent)
* Build the video (section 4) and the slides (section 5).
* Check frames and slides visually before posting (contact sheets).
* Deliverable: video master (voiced), Facebook version (no voice), cover image, slide images.

Station 3: Publish
* Upload files to this repo (branch posts), then schedule through Metricool using the raw GitHub links (section 6).
* Post straight away unless Hamza says otherwise. He has approved posting to all platforms.

Station 4: Report and log
* Confirm each platform shows Published in Metricool (getScheduledPosts). Fix any errors.
* Add the posts to content_log.md and push.
* Send the Slack update (rule 12) and a short report to Hamza.

# 4. Video spec

* Canvas drawn at 1080 x 1920 logical size, rendered at 2x to 2160 x 3840, 30 fps.
* First 0.35 seconds is the cover frame (TikTok ignores custom covers on this account and uses the first frame). Also export the cover as a JPG for Instagram and Facebook.
* Hook in the first 1 to 3 seconds. A visual change every 2 to 4 seconds. Captions on screen for silent viewing, kept above the bottom 230 pixels.
* Every topic gets its own scenes, characters and palette. Previous palettes used: purple and gold, warm paper with black and orange, cobalt blue with yellow, maroon with peach, deep teal with amber.
* Voiceover: Speko audio synthesis with body {"intent":{"language":"en-MY","optimizeFor":"balanced"},"voice":"Charon","constraints":{"allowedProviders":{"tts":["google"]}}}. Transcribe it back with word timestamps to set scene marks. Speko has a monthly spending cap; check the balance before many voiceovers.
* Music and sound effects are synthesised in audio.py (original, no copyright issues).
* Ending: toolkit/ending4k.mp4 (6 seconds, logo smaller and centred). The tagline voiceover (tagline.wav) is mixed in at ending start plus 2.2 seconds by addtag.py.
* Two versions per video: voiced (Instagram and TikTok) and music only (Facebook, see section 6).
* Encode: H.264 high profile, CRF 16, maxrate 45M, AAC 256k, loudness normalised.

Build steps (in a new folder per video, using the toolkit):
1. Save the voiceover as KEY.wav. Write build_KEY.py (see examples) with marks taken from the transcript, captions and sound design, then run it. It writes KEY.json, KEY_mix.wav and KEY_mute.wav.
2. Run python3 toolkit/addtag.py KEY to make KEY_final.wav with the tagline.
3. Write KEY.js with the scenes (see examples/dinner.js for illustrated characters and examples/bio.js for UI mockups). Start render with x.setTransform(2,0,0,2,0,0).
4. Preview: node toolkit/render4k.js KEY stills NAME 0 2 4 6 ... then look at KEY_sheet.jpg.
5. Cover: node toolkit/render4k.js KEY cover NAME
6. Full: node toolkit/render4k.js KEY full NAME  (outputs HQ_Empire_NAME.mp4 and HQ_Empire_NAME_Facebook.mp4)

# 5. Slides spec

* 5 slides, 1080 x 1350 logical, rendered at 2x (2160 x 2700) for Instagram and Facebook.
* TikTok only accepts up to 1080p: make 1080 x 1350 copies for TikTok.
* Slide 1 is the cover: strong hook, readable in the grid. Last slide: call to action with WhatsApp and website.
* Use drawn graphics (SVG icons, UI mockups, illustrations), not just text. Fill the space; no large empty areas.
* Template: examples/slides_lost_phone.py plus examples/slides_shot.js (Playwright screenshot). Add meta charset utf8 to the HTML.
* Fonts used: Archivo Black, DM Sans, Inter Display (system), plus Fraunces, Nunito, Caveat, Anton from @fontsource.

# 6. Publishing (Metricool)

* Brand id (blogId): 7682108. Timezone: Asia/Kuala_Lumpur.
* Media must be a public URL. Use https://raw.githubusercontent.com/hqempireceo-bit/hqempireposts/posts/FOLDER/FILE
* Voiced video: providers instagram and tiktok. instagramData {"type":"REEL","showReelOnFeed":true,"isAiGenerated":true}, tiktokData {"title":"...","privacyOption":"PUBLIC_TO_EVERYONE","autoAddMusic":false,"isAigc":true}, videoThumbnailUrl set to the cover JPG.
* Facebook video: separate post, provider facebook, facebookData {"type":"REEL"}, the music only version (Metricool cannot set Facebook's AI label, and a realistic AI voiceover needs one). Keep visuals illustrated or graphic, not photorealistic, so Facebook needs no label.
* Slides: one post for instagram and facebook with the 2x images (instagramData type POST, isAiGenerated false); one post for tiktok with the 1080p copies and tiktokData autoAddMusic true.
* Caption format: hook line, short value paragraph, share prompt, then
  "WhatsApp us at +60 11 6231 1501 or send us a message."
  "Website: hqempireconsultancy.com"
  then 5 hashtags ending with #HQEmpire.
* Check status after a few minutes. TikTok links returned by Metricool contain a space and may not open; say "on the HQ Empire profile" instead.

# 7. Known limits and lessons

* TikTok rejects images larger than 1080p.
* TikTok cover images are ignored on this account, so the video's first frame must be the cover.
* Metricool cannot add music to Instagram photo posts. TikTok photo posts get TikTok's automatic music (the song cannot be chosen).
* Published TikTok posts cannot get music added, and covers can only be changed in the TikTok app.
* The Google Drive connector cannot upload files over about 3 MB; that is why files go through GitHub.
* ElevenLabs image generation (free plan) has a small daily limit. Its file host elevenlabsusercontent.com was blocked in the cloud workspace; on a local machine it should download normally.
* Metricool test draft dated 31 December 2026 ("TEST DRAFT. Do not publish.") can be deleted.

# 8. Open items

* Scheduled daily runs (1 video and 1 slide post per day) are not set up yet. Test one full run end to end first.
* Optional: switch TikTok to a Business account so custom covers work.
* Optional: delete the three extra Instagram slideshow reels if Hamza wants.

# 9. Files

* content_log.md: every post, topic, hook, flow and palette. Read before Station 1, update after Station 4.
* day1 to day5: published post files.
* toolkit: render4k.js, common.js, frames.js, audio.py, addtag.py, ending4k.mp4, intro_phone.mp4, tagline.wav, mask.png, examples. Install with npm install inside toolkit, and Python with numpy.
