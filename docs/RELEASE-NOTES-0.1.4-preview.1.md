# PaperMode 0.1.4 Preview 1

This preview improves Accessibility permission recovery and feedback for locked video controls.

- When permission is missing, **Fix Accessibility…** opens steps for enabling PaperMode or recovering an old grant after replacing the app. **Open Settings** and **Check again** provide separate actions. Recovery touches only PaperMode's grant.
- The lock reminder distinguishes a missing video, ambiguous player controls, unresponsive Accessibility queries, changed controls or video windows, and seeking that needs video focus.
- Playback and seek acknowledgements say **requested** because macOS accepting an action does not confirm the video changed state or position.
- The usage guide narrows its input-blocking claim to the built-in devices and recognized media input tested on the development Mac.

Owner checks on a local packaged build passed permission recovery, a no-video lock and unlock, YouTube play/pause and seeking in Chrome, Safari, and Firefox, and a course-player seek-focus warning without changing volume. The changed-window feedback has not been physically tested. Other sites and browser combinations, external devices, Intel Macs, older macOS versions, and clean-machine installation remain unverified.

This Apple Silicon preview is ad-hoc signed and **not notarized by Apple**. macOS may require **Open Anyway** in Privacy & Security. Quit an older PaperMode copy before replacing it, then follow the bundled `INSTALL.md`. This is an early test build, not a stable release.
