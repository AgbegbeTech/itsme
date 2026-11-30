# Help build It's Me

All contributors are welcome, including people who use AAC and people who do not write code. Lived experience is valuable expertise; no one is required to disclose a diagnosis or personal history.

## Start here

1. Read the README and try the app locally.
2. Open an issue describing the barrier, missing vocabulary or proposed improvement.
3. Discuss changes that affect stable board positions, privacy or access.
4. Fork, create a branch, make a focused change and run `node tests/smoke.mjs`.
5. Submit a pull request with the reason, changes, test results and any limitations.

## Priority contributions

- Vocabulary review and culturally responsive, age-inclusive language.
- Accessible, correctly licensed pictograms, translations and language packs.
- iOS/Android offline speech and PWA installation testing.
- Switch scanning, keyboard navigation, screen readers, touch access and alternative input.
- Open Board Format import/export and local data resilience.
- Browser tests and a reproducible Worker build pipeline.

Preserve original board indices and stable personal tile keys. New vocabulary should use stable positions; do not silently reorder established tiles. Avoid relying on color alone. Make features optional when they could change a communicator's established experience. Confirm generated symbols with the communicator, rather than treating a guess as authoritative.

## Review checklist

- No personal health information, photos, real communication history, API credentials or private recordings.
- No trackers, ads, account requirement or paid API dependency for basic communication.
- Keyboard and touch interaction checked; reduced-motion and dark/high-contrast modes considered.
- Third-party assets have explicit compatible licenses and attribution.
- Include a description of what was tested and what remains unverified.

Be respectful, assume competence, and follow our [Code of Conduct](CODE_OF_CONDUCT.md). By submitting a contribution you represent that you have the right to submit it under the project's AGPL-3.0-only license.
