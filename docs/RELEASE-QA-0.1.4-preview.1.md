# PaperMode 0.1.4 Preview 1 release QA

Published prerelease: [v0.1.4-preview.1](https://github.com/prajwalbhatia/paperMode/releases/tag/v0.1.4-preview.1). Source: clean merged main commit `f59299a0477e7b1c26ea9efe167ab25dbe644d0c` from [release PR #15](https://github.com/prajwalbhatia/paperMode/pull/15). ZIP SHA-256: `d2d4500e730d79dec694f54a6bc0e0b5423fc9f85bb1e27bf45a2c009c064f4c`.

- [x] Release PR CI passed JavaScript tests, native policy tests, and ARM64 package verification. The local release preparation passed 69 JavaScript tests and the native policy suite.
- [x] The preview script packaged from the clean merge commit, extracted the ZIP, and verified app structure, ARM64 binaries, ad-hoc signing, source inventory, notices, and installation instructions.
- [x] The ZIP downloaded from the draft GitHub release matched the local SHA-256 and the checksum asset. GitHub's asset digest matched as well.
- [x] On an earlier local packaged build with the same runtime code, the owner confirmed permission recovery, no-video feedback and unlock, YouTube playback and seeking in Chrome, Safari, and Firefox, and the seek-focus warning without changing volume. See [feature QA](PERMISSION-PLAYER-FEEDBACK-QA.md).
- [ ] The exact published ZIP was not physically installed or lock tested. The owner chose publication with this limitation disclosed in the release notes on 2026-12-02.
- [ ] Foreground-window-switch feedback, clean-machine installation, external devices, Intel Macs, and older macOS versions remain unverified.

This preview is ad-hoc signed and unnotarized. Do not silently replace its published assets; changes require a new version, checksum, and release record.
