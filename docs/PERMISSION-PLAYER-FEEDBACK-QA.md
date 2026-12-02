# Permission recovery and player feedback QA

This feature branch changes the menu and helper messages. It does not change input filtering, the two-second unlock chord, or release artifacts. Test a local build before publishing a new preview; keep the current published app until that test passes.

## Automated checks completed

- [x] JavaScript tests pass, including recovery guide actions and clearing a stale trusted report after revocation.
- [x] Native policy tests pass, including the distinction between no player, ambiguous controls, and an incomplete Accessibility scan.
- [x] ARM64 helper compiles and the packaged app passes structural verification.

## Physical checks before release

- [ ] With a valid grant, the menu shows **Ready** and still starts and unlocks a normal session.
- [ ] With PaperMode's grant off, the menu shows **Permission required** and **Fix Accessibility…** opens focused instructions. **Open Settings** opens the correct pane; granting access and choosing **Check again** returns to **Ready**.
- [ ] With a stale grant after replacing a local build, the guide explains quitting, removing only PaperMode's old entry, and enabling the Applications copy. The user can reach **Ready** without changing other apps' grants.
- [ ] Start over a browser tab without a recognized video. The card says **No compatible video found**; the lock and two-second unlock still work.
- [ ] On a compatible video in Chrome, Safari, and Firefox, pause/resume and both seek directions still work. A successful request remains labelled **requested**, never confirmed.
- [ ] Switch the foreground video window after locking. PaperMode refuses the old target with a **Video window changed** message and unlock still works.
- [ ] On a player that requires focused arrows, move focus away from the video before seeking. PaperMode says **Seek needs video focus** instead of changing an unrelated control.

An ambiguous or slow Accessibility tree is hard to produce reliably with physical browsers. The native classification tests cover those cases; a real browser report should include the exact card message, browser, and whether the video was in full screen. Never record private lesson URLs or page content in diagnostics.
