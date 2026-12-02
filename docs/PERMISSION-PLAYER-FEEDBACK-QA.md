# Permission recovery and player feedback QA

This feature branch changes the menu and helper messages. It does not change input filtering, the two-second unlock chord, or release artifacts. Test a local build before publishing a new preview; keep the current published app until that test passes.

## Automated checks completed

- [x] JavaScript tests pass, including recovery guide actions and clearing a stale trusted report after revocation.
- [x] Native policy tests pass, including the distinction between no player, ambiguous controls, an incomplete Accessibility scan, and a same-browser window switch with no detectable player.
- [x] ARM64 helper compiles and the packaged app passes structural verification.

## Physical checks on the local packaged build (2026-12-02)

- [x] With a valid grant, the menu showed **Ready** and started and unlocked normal sessions.
- [x] After the local build changed from Ready to **Permission required**, **Fix Accessibility…** opened **Restore Accessibility access** with Open Settings, Check again, and Not now. Open Settings reached the correct pane; after PaperMode-only grant recovery, Check again returned to **Ready**.
- [x] A stale enabled switch was observed. The guide described the PaperMode-only reset; quitting the QA build, resetting only PaperMode's grant, reopening it, and enabling its new entry restored **Ready**. No unrelated app grant was changed.
- [x] On a Chrome tab without video, the card said **No compatible video found**; the lock and two-second unlock still worked.
- [x] On YouTube watch pages in Chrome, Safari, and Firefox, the owner confirmed pause/resume, both seek directions, and two-second unlock on this packaged QA build.
- [ ] Physically switch to another window of the same browser after locking, including a window without video. Play/pause and seek should both report **Video window changed**; unlock should still work. The failure classification is covered by native policy tests, but this browser transition has not been exercised on the rebuilt app.
- [x] On a supported Chrome course player, focus on the volume control led to **Seek needs video focus**; the volume stayed unchanged.
- [x] After QA, the local build was quit and the published `/Applications/PaperMode.app` was reopened. Its PaperMode-only grant was restored; the menu showed **Ready** with Start enabled.

An ambiguous or slow Accessibility tree is hard to produce reliably with physical browsers. The native classification tests cover those cases; a real browser report should include the exact card message, browser, and whether the video was in full screen. Never record private lesson URLs or page content in diagnostics.
