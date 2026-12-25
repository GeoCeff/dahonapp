"use strict";
// Short, quiet sounds made on the device. No sound files, nothing before the first tap,
// and a switch in Privacy and settings. Emergency buttons stay silent.
const SOUND = "dahon-sound";
let soundOn = true, audio = null;
try { soundOn = localStorage.getItem(SOUND) !== "0"; } catch {}
// name: [[pitch in Hz, start in seconds, length in seconds, loudness], ...]
const tones = {
  tap: [[620, 0, .05, .035]], pick: [[740, 0, .06, .04]], open: [[494, 0, .07, .035], [659, .05, .1, .03]], back: [[587, 0, .06, .035], [440, .05, .09, .03]],
  next: [[523, 0, .08, .04], [784, .07, .13, .035]], good: [[523, 0, .1, .04], [659, .08, .1, .04], [784, .16, .2, .035]], drop: [[392, 0, .09, .04], [294, .07, .13, .035]], wrong: [[233, 0, .12, .05], [220, .13, .16, .045]],
};
function play(name) {
  if (!soundOn || !tones[name]) return;
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    for (const [hz, at, len, loud] of tones[name]) {
      const start = audio.currentTime + at + .004, osc = audio.createOscillator(), vol = audio.createGain();
      osc.type = "triangle"; osc.frequency.value = hz;
      vol.gain.setValueAtTime(0, start); vol.gain.linearRampToValueAtTime(loud, start + .006); vol.gain.exponentialRampToValueAtTime(.0001, start + len);
      osc.connect(vol).connect(audio.destination); osc.start(start); osc.stop(start + len + .02);
    }
  } catch {} // a browser without audio simply stays quiet
}
const actSound = { back: "back", close: "back", next: "next", pass: "next", go: "tap", ask: "pick", look: "open", undo: "back", help: "", erase: "drop", reset: "drop", noteDrop: "drop", followDrop: "drop", itemDrop: "drop", sound: "" };
if (typeof module !== "undefined") module.exports = { tones, actSound };
