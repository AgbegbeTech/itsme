# It's Me ✳ — Every voice deserves to be heard

**Free, community-built augmentative and alternative communication (AAC).**

[Try the app](https://itsme.parkr.design/) · [Contribute](CONTRIBUTING.md) · [Roadmap](ROADMAP.md)

It's Me is an independent, installable progressive web app for people who cannot reliably rely on spoken language. Communication is about more than requesting things: it includes refusing, choosing, joking, storytelling, relationships, identity, learning and self-advocacy.

## We need your help

We are inviting AAC users, nonspeaking and speaking autistic people, disabled people, families, speech-language pathologists, educators, accessibility specialists, illustrators, translators and software developers to help shape this project.

You do not need to be a programmer. Test the app, identify missing vocabulary, suggest clearer symbols, report accessibility barriers, improve documentation, or contribute code. AAC users should lead decisions about their own communication.

Please open an issue with your idea, or fork the repository and submit a pull request. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## What works in v1.4

- 40 communication boards, including a stable 42-tile core board.
- 1,322 additional vocabulary positions (1,202 distinct added words and phrases).
- Vocabulary search, topic filtering, sentence construction and free typing.
- Device speech synthesis, preferred voices, favorites, speed, pitch and volume.
- Light, dark, system and high-contrast modes.
- 96 personal vocabulary positions, local photos, emoji suggestions, letter-badge fallback and a custom pictogram drawing canvas.
- Adjustable board density, timed visual scanning with Space/Enter selection, and local backup/restore.
- Installable PWA and service-worker caching.

Basic communication requires no account, subscription, AI API or cloud vocabulary storage. Optional online voices may transmit text to the device voice provider; they are disabled by default. Browser storage can be erased: regularly export backups. Offline speech depends on the device's installed voices.

## Optional communication companion

The local PIN is an optional device-only convenience gate, not cloud identity or a secure vault. The companion uses fixed intent-based phrases and never auto-speaks. Supported browsers may optionally rank generic phrase suggestions using a device language model; no private message is sent. All AAC boards, safety shortcuts and the phrase guide work without a cloud AI service. The gentle attention chime is local only. Public sharing uses standard social metadata and no advertising pixels.

## Install on a phone

Open https://itsme.parkr.design/ in Safari on iPhone/iPad, choose Share → Add to Home Screen, then launch the app. On Android, use Chrome's Install app / Add to Home screen option. Test speech and the installed app in airplane mode before relying on it.

## Run locally

Requirements: Python 3 and a modern browser. No package installation or API key required.

```bash
python3 -m http.server 4173 --directory public
```

Open http://localhost:4173/. Service workers work on localhost or HTTPS.

Run the source checks with Node.js 20+:

```bash
node tests/smoke.mjs
```

## Project layout

- `public/` — browser HTML, CSS, JavaScript, PWA manifest, icons and service worker.
- `worker.mjs` — Cloudflare application source at the v1.4 snapshot (embedded archive routes excluded to avoid recursive packaging).
- `tests/` — lightweight static checks.
- `CONTRIBUTING.md` — how to help.
- `ROADMAP.md` — priorities and known gaps.

The deployed Worker embeds the browser assets. When changing public files, keep the deployment bundle in sync; this snapshot does not include an automated Worker build/deploy pipeline.

## Principles

Presume competence. Respect refusal, consent, privacy, and individual language preferences. Never rearrange an established board unexpectedly. Do not gate communication behind AI, accounts or payment. Do not publish personal photos, communication histories, or children's identifying information in issues or pull requests.

This is an early independent implementation, not a clinically validated replacement for an individualized AAC system. Keep established communication supports available. Full pictographic coverage, physical-device testing, advanced access methods, and broader language support remain priorities. This project is not affiliated with TouchChat or its vendors.

## License

Source code: GNU Affero General Public License v3.0 only (AGPL-3.0-only). See [LICENSE](LICENSE). Emoji appearance and installed speech voices are provided by the user's operating system/browser and are not bundled proprietary assets. Contributions must use compatible licensing and respect third-party asset rights.

**My voice. My words. My world.**

## Noncommercial mission and research sandbox (v1.4)

It's Me is operated with a noncommercial public-benefit mission: no paid AAC, ads, data sales, research participation fees or mandatory AI. We do not claim registered nonprofit or tax-exempt status. AGPL-3.0-only remains the code license and permits commercial use by downstream licensees.

The [Language Research Lab](https://itsme.parkr.design/research) explores synthetic phrase-level communication, repetition, rhythm, color and context, with a transparent rule baseline and optional browser-provided AI ranking. It is a prototype, not clinical evidence, therapy, diagnosis, GLP classification or participant enrollment. No participant data, recordings, consent records or training data are collected. Real-data collection is disabled pending independent ethics/protocol review and applicable legal/privacy review. See [research safeguards](https://itsme.parkr.design/research-policy) and [RESEARCH_PROTOCOL.md](RESEARCH_PROTOCOL.md). We welcome co-design, code, and synthetic-example contributions; never publish real communication or clinical records in issues.

## v2 Sovereign release candidate

New /about/ mission page, local fictional acoustic comparison, expiring permission slips, blocked-transfer exercise, local hash-chained event trail, JSON export and deletion of lab data. No microphones, cameras, real participant data, paid models, or network inference are enabled. The trail covers only this lab; it is not an independently witnessed security ledger. Basic AAC is unchanged. Run `node tests/sovereign.mjs` and `node tests/release-v2.mjs` alongside the original smoke checks. This candidate is not a clinically validated release.

## v2.1 Visual Communication candidate

3,436 Mulberry SVG filenames indexed locally; 12 bundled starter word mappings. Settings → Enable visual starter pack switches matching uncustomized tiles without moving words. Add Word → Picture symbols → choose a picture; additional previews require an explicit button. Save tile stores rasterized pictures and attribution with the local board. Emoji/text and photo/drawing remain fallbacks. Browser storage limits apply. No other libraries integrated yet. Artwork © Steve Lee, CC BY-SA 4.0; see /symbol-credits/. Run `node tools/preview.mjs` (Node 22+) and `node tests/symbols.mjs`. No paid services or DARIA required.

## v3 My World release candidate

Classic Board stays available with unchanged board layout and existing preferences. The opt-in starter pack now contains 36 bundled Mulberry pictures. My World offers three interactive illustrated object scenes and a list alternative; My Life supports local personal photos and editable hotspots; My Stories saves shared-composer lines, typed lines, reordering and explicit speech. All modes use the existing composer and voice. Creations have a separate validated local JSON backup, restore and deletion. No network/sensor or AI calls in the creative modes. Device storage and physical access testing remain limitations. Run `node tests/world.mjs` alongside existing tests.

## v3.1 Visual library

12 curated Wikimedia Commons photograph records with per-file license and author. On-demand same-origin photo previews use a fixed allowlist of source filenames, bounded raster responses and Wikimedia-only redirects. Add words → Real photographs & my pictures. Settings → Import picture collection accepts up to 100 licensed JPEG/PNG/WebP images per batch (1,000 total), local IndexedDB, filename search, backup/restore/delete. Separate copies on saved AAC tiles retain attribution. External resource directory links to PiCom Realistic, Global Symbols, ARASAAC, OpenSymbols, Sclera, Openverse, OpenAAC and additional collections. External directories are not integrated catalogs; API credentials and redistribution rights remain necessary. Run `node tests/visual-library.mjs`.

## v3.2 unified visual catalog and update lifecycle

6,471 indexed public visual records (3,436 Mulberry, 12 curated photo records, 20 AnchorAAC, 3,003 Sensory variants); optional ARASAAC English catalog adds records when available. Counts are records/variants, not unique concepts or downloaded images. Noncommercial artwork defaults off. Automatic update checks on foreground, reconnect and while running; reload deferred until Classic Board is idle, no phrase, editor, scanning or speech. Existing local data stays untouched. See [third-party notices](THIRD_PARTY_NOTICES.md), [public notices](https://itsme.parkr.design/open-source/) and [visual library](https://itsme.parkr.design/visual-library/). School licensing review remains required.

## v3.3 Family Edition — My Phrases (development)

A dedicated phrase-based communication mode with 24 fixed positions, six per page, and 12 editable starter expressions. Full personal phrases are added exactly as written to the shared composer and wait for explicit Speak. Refusal, consent, help and other core vocabulary remain available. No automatic rearrangement, developmental stage assignment, speech recording, or AI inference. Picture selection reuses the unified v3.2 catalog and preserves source attribution; selected pictures and phrases are saved locally and can be exported or restored separately. Noncommercial artwork remains opt-in. The catalog itself has not been expanded in this release. Browser storage quotas and device voices vary; test on actual devices and retain existing AAC access.

Run `node tests/family-phrases.mjs` for fixed positions, persistence, attribution, invalid input, and embedded Worker parity. Run the existing regression suite and test PWA installation, offline speech, scanning, touch, keyboard, and recovery with AAC users before publishing. This branch is not a production deployment.

## Family Edition offline v24 (development)

The installed app serves its cached communication shell first. New releases are staged in a separate cache, failed installation retains the prior release, and activation waits for an idle Core board and a single open window (or normal browser activation after clients close). Update checks run on reconnect, foreground, focus and every minute while visible. Known cellular/data-saver connections are skipped by the application check; browsers may independently check service workers. Wi-Fi type and background scheduling are not reliably exposed on iOS, so open the app when connected.

Settings → Offline access & updates enables a resumable Mulberry pack (3,436 catalog pictures). Images download in bounded batches on recognized Wi-Fi/Ethernet, or with explicit session permission if the browser cannot identify the network. Downloaded images are available in the unified picture picker offline; pauses retain existing downloads. Other source collections are not bulk downloaded by this release. Saved personal images and phrase data are retained locally. Offline speech depends on installed device voices. Browser storage can be cleared or evicted; export backups.

Run `node tests/offline-family.mjs` and the existing regression tests. Verify on real iPhone/iPad and Android hardware over Wi-Fi, airplane mode, interrupted downloads, and a staged release before production deployment.

## Family Edition v25 — adaptive picture switching

Pictures can be selected for any typed word, phrase or gesture via Pictures in the shared composer or Settings. Search cues suggest related terms locally without changing the expression. Choices remain fixed until explicitly saved or restored, and are used across boards and the composer; individually personalized tile and phrase photos take priority. The new Gestures & body language topic has 22 fixed entries; gesture meanings are selected by the communicator, never inferred from a camera. Source attribution is retained and selected images are available offline. A separate local backup protects up to 64 active adaptive image preferences (subject to browser quota). Original boards and speech settings remain unchanged.

No camera, gesture recognition, AI-generated imagery, or automatic meaning inference is introduced. Additional picture packs and physical device testing remain separate release work.
