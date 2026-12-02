# PaperMode

**Keep your lesson on screen and your notebook on your laptop.** PaperMode is a free, open-source macOS menu bar app that blocks keyboard and trackpad input while you take handwritten notes. Your video stays visible, and a small on-screen card always shows how to unlock.

[Website](https://prajwalbhatia.github.io/paperMode/) · [Download v0.1.4 Preview 1](https://github.com/prajwalbhatia/paperMode/releases/tag/v0.1.4-preview.1) · [Report a bug or suggest a feature](https://github.com/prajwalbhatia/paperMode/issues/new/choose)

| Getting ready | While locked |
| --- | --- |
| ![PaperMode's five-second countdown](website/assets/app-countdown-0.1.3.png) | ![PaperMode's compact reminder with playback shortcuts and unlock progress](website/assets/app-reminder-0.1.3.png) |

## Install

The current download is an **Apple Silicon preview**. It was tested on macOS 27.2.1. macOS 13 is the build target, but older macOS versions and Intel Macs have not been verified. The preview is ad-hoc signed and **not notarized by Apple**, so macOS may require an **Open Anyway** exception.

1. Download [PaperMode-0.1.4-macos-arm64-unnotarized-preview.zip](https://github.com/prajwalbhatia/paperMode/releases/download/v0.1.4-preview.1/PaperMode-0.1.4-macos-arm64-unnotarized-preview.zip) from the [official release](https://github.com/prajwalbhatia/paperMode/releases/tag/v0.1.4-preview.1).
2. Quit any running PaperMode copy. Extract the ZIP, drag **PaperMode.app** into **Applications**, then open it from there. PaperMode appears in the menu bar rather than as a normal window.
3. If macOS blocks the first launch with an unverified-developer warning, open **System Settings → Privacy & Security → Open Anyway**, confirm, and authenticate locally. Only use this exception for the official download and the expected verification warning.
4. Enable **PaperMode** in **Privacy & Security → Accessibility**. On the tested macOS 27 host, the list is called **Device Control and Data Access**; enable **PaperMode** and **papermode-helper** if both appear. Close the welcome guide, choose **Check permission and layout** from the menu, and wait for **Ready**.

If the menu still says **Permission required** while the switch is on, quit PaperMode, remove **only PaperMode's** old permission entry, reopen the copy in Applications, enable it again, and choose **Check permission and layout**. This can happen when replacing a development or older preview build. The [installation guide](docs/INSTALL.md) has the full recovery and removal steps.

## Use

Bring your lesson to the front, close the guide, and start PaperMode. A visible five-second countdown gives you time to place your notebook. The video and screen remain visible while the keyboard and pointer are blocked. The lock has **no automatic timeout**; the unlock shortcut remains visible on the card.

| Action | Shortcut |
| --- | --- |
| Start | Control + Option + Command + P, or **Start PaperMode** in the menu |
| Pause / resume a compatible video | Control + Option + Command + Space; release before pressing again |
| Seek back / forward about five seconds | Control + Option + Command + Left / Right Arrow |
| Unlock | Hold Control + Option + Command + L for two seconds |

Unlock progress traces the card's border. Releasing the keys early resets it. Closing the laptop ends the session; waking does not relock it. If another app owns the start shortcut, use **Start PaperMode** in the menu.

The input lock works independently of the video site. Playback and seeking require a compatible player in **Chrome, Safari, or Firefox** with controls exposed through macOS Accessibility. Some course players need you to click the video before locking so it has focus. PaperMode detects recognizable Play/Pause controls, a timeline, and nearby media controls; it does not use a browser extension. Tested players include YouTube in all three browsers, a Chrome course player, Firefox Udemy and Vimeo, and a Firefox InterviewReady lesson. The reminder distinguishes missing video, ambiguous or changed controls, changed windows, and missing seek focus. Unlock to control the video normally if a request is unavailable. “Requested” means PaperMode sent an action; it does not confirm that the video changed.

PaperMode checks GitHub for newer releases and can alert you while idle. **Check for Updates…** runs a manual check. Updates are not downloaded or installed automatically.

## Current limits

- Built-in keyboard, trackpad, pointer, and recognized media-key blocking passed on the development Mac. External keyboards and mice remain unverified. Power and unknown system events are deliberately passed through.
- Player compatibility depends on the browser and the player's Accessibility layout. English control labels and an unambiguous player are currently required.
- The v0.1.4 ZIP passed source, signature, architecture, package, and checksum checks, including a download from the draft release. Owner physical checks passed on an earlier local packaged build with the same runtime code. The exact published ZIP has not been physically installed or lock tested; see [release QA](docs/RELEASE-QA-0.1.4-preview.1.md).

## Development

Requirements: Apple Silicon macOS, Node.js **22.13.0 or newer within Node 22** (`.nvmrc` pins the tested 22.22.2), npm, and Xcode or Command Line Tools with Swift.

```sh
npm ci
npm run check:native
npm start
```

Use `npm run start:test` for a first app-level lock test; that development mode ends a session after 30 seconds. Packaged sessions have no automatic timeout. Run `npm test`, `npm run test:native`, and `npm run check:app` for local checks. See [setup and troubleshooting](docs/SETUP.md) and [release preparation](docs/RELEASE.md).

## Contribute

PaperMode is licensed under [MIT](LICENSE). Contributions and feature ideas are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md) and the [issue forms](https://github.com/prajwalbhatia/paperMode/issues/new/choose). Follow the [Code of Conduct](CODE_OF_CONDUCT.md), and report security concerns using the private channel in [SECURITY.md](SECURITY.md).
