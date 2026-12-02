const { readFileSync, mkdirSync, writeFileSync, renameSync } = require('node:fs');
const { dirname, join } = require('node:path');

const instructions = [
  '1. Allow access\nEnable Accessibility for the app macOS identifies. In development this may be Visual Studio Code; the installed app may have a different name. Return to the paper icon in your menu bar and wait for Ready.',
  '2. Start your course\nClose this guide to start PaperMode. Press Control + Option + Command + P or choose Start PaperMode. A five-second countdown gives you time to release the keys and position your notebook. Your video stays visible and keeps playing.',
  '3. Unlock deliberately\nLift the notebook and hold Control + Option + Command + L together for two seconds. Releasing early resets the hold. The reminder stays visible while input is locked.',
  'Play/pause while locked\nPaperMode can lock input over any browser. Playback controls work in Chrome, Safari, and Firefox when macOS Accessibility exposes one recognizable player. Bring your course video to the front before starting. Lift the notebook and press Control + Option + Command + Space once to pause or resume. Release the keys before pressing again. PaperMode controls the player selected when the session started. If the video does not respond or play/pause is unavailable, unlock and use the player normally.',
  'Skip while locked\nOn a compatible player, press Control + Option + Command + Left Arrow to go back about five seconds, or Right Arrow to go forward. Release the arrow before pressing again. Some course players need you to click the video before locking so it has focus. Check the video after each request. If seeking is unavailable, unlock and use the player normally.',
  'On the tested Mac, built-in keyboard, trackpad, and recognized media input are blocked. External devices remain unverified. Normal sessions have no time limit; hardware power/Touch ID and macOS security controls remain available.'
];
const permissionRecovery = 'Permission still required?\nIf PaperMode is already enabled in System Settings, close this guide and choose Fix Accessibility… from the menu for recovery steps.';
const recoveryInstructions = [
  'Check the installed copy\nQuit other PaperMode copies. Open PaperMode from Applications, then choose Check permission and layout from its menu. Development builds and the installed app can have separate grants.',
  'If PaperMode is missing or off\nOpen System Settings → Privacy & Security → Accessibility and enable PaperMode. On macOS 27, the list may be called Device Control and Data Access. Add PaperMode from Applications with + if it is missing; enable papermode-helper too if shown.',
  'If the switch is already on\nClose this guide and quit PaperMode. Remove only PaperMode’s old entry from the list, then reopen the copy in Applications. Add it with + if needed, enable it, and choose Check permission and layout. Keep other apps’ permissions unchanged.'
];

class UsageGuide {
  constructor(path, { dialog, canShow, needsPermission, requestPermission, checkPermission = async () => {}, onVisibilityChange = () => {}, onError = () => {} }) {
    Object.assign(this, { path, dialog, canShow, needsPermission, requestPermission, checkPermission, onVisibilityChange, onError });
    this.isOpen = false;
  }
  notifyStartBlocked() {
    if (this.isOpen) this.dialog.notifyStartBlocked?.();
  }
  hasBeenSeen() {
    try { return JSON.parse(readFileSync(this.path, 'utf8')).welcomeVersion === 1; }
    catch { return false; }
  }
  remember() {
    // Only onboarding acknowledgement is persisted, never lock state or input.
    try {
      mkdirSync(dirname(this.path), { recursive: true });
      writeFileSync(`${this.path}.tmp`, JSON.stringify({ welcomeVersion: 1 }) + '\n', { mode: 0o600 });
      renameSync(`${this.path}.tmp`, this.path);
    } catch { /* A read-only profile must not prevent use of the app. */ }
  }
  async show({ firstUse = false, recovery = false } = {}) {
    if (this.isOpen || !this.canShow() || (firstUse && this.hasBeenSeen())) return;
    this.isOpen = true;
    this.onVisibilityChange();
    try {
      const permission = this.needsPermission();
      const recovering = recovery && permission;
      const { response } = await this.dialog.showMessageBox({
        type: 'info', title: 'PaperMode',
        icon: join(__dirname, '../../assets/PaperMode.png'),
        message: recovering ? 'Restore Accessibility access' : firstUse ? 'Welcome to PaperMode' : 'Watch your course. Take paper notes.',
        detail: (recovering ? recoveryInstructions : permission ? [instructions[0], permissionRecovery, ...instructions.slice(1)] : instructions).join('\n\n'),
        buttons: recovering ? ['Open Settings', 'Check again', 'Not now'] : permission ? ['Enable Accessibility…', 'Not now'] : ['Got it'],
        defaultId: 0, cancelId: recovering ? 2 : permission ? 1 : 0, noLink: true
      });
      this.remember();
      if (permission && response === 0 && this.canShow()) await this.requestPermission();
      if (recovering && response === 1 && this.canShow()) await this.checkPermission();
    } catch (error) { this.onError(error); }
    finally { this.isOpen = false; this.onVisibilityChange(); }
  }
}
module.exports = { UsageGuide };
