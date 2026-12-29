// Each pack holds complete, independently encoded clips. Decode just the selected
// byte range so changing ingredients never plays audio from the adjacent word.
const base = new URL("./assets/pronunciation/", import.meta.url);
let indexRequest;
let context;
let active;
const packs = new Map();

async function getFile(file) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(new URL(file, base), {signal:controller.signal});
    if (!response.ok) throw new Error("Voice download failed");
    return await (file.endsWith(".json") ? response.json() : response.arrayBuffer());
  } finally {
    clearTimeout(timeout);
  }
}

async function clip(code, pronunciation) {
  indexRequest ??= getFile("index.json").catch(error => {
    indexRequest = undefined;
    throw error;
  });
  const index = await indexRequest;
  const [file, start, end] = index[code][pronunciation];
  if (!packs.has(file)) {
    if (packs.size >= 6) packs.delete(packs.keys().next().value);
    packs.set(file, getFile(file).catch(error => {
      packs.delete(file);
      throw error;
    }));
  }
  const data = await packs.get(file);
  return data.slice(start, end);
}

export function stopReading() {
  if (!active) return;
  const {button, source, utterance} = active;
  active = null;
  button.setAttribute("aria-pressed", "false");
  button.removeAttribute("aria-busy");
  if (source) {
    source.stop();
    source.disconnect();
  }
  if (utterance) speechSynthesis.cancel();
}

function finish(play, failed = false) {
  if (active !== play) return;
  active = null;
  play.source?.disconnect();
  play.button.setAttribute("aria-pressed", "false");
  play.button.removeAttribute("aria-busy");
  if (failed && play.button.isConnected) {
    const message = document.createElement("span");
    message.className = "listen-error";
    message.setAttribute("role", "status");
    message.textContent = "Audio unavailable. Reconnect and tap to retry.";
    play.button.parentElement.append(message);
  }
}

function localVoice(play) {
  const {button} = play;
  if (!button.isConnected) return stopReading();
  const language = button.dataset.voice === "yue" ? /^(yue\b|zh-(Hant-)?HK\b)/i
    : /^(cmn\b|zh-(Hans-)?CN\b|zh-Hans$)/i;
  const voice = window.speechSynthesis?.getVoices().find(v =>
    v.localService && language.test(v.lang.replaceAll("_", "-")));
  if (!voice) return finish(play, true);
  const speech = new SpeechSynthesisUtterance(button.querySelector("b").textContent);
  play.utterance = speech;
  speech.voice = voice;
  speech.lang = voice.lang;
  speech.rate = .85;
  speech.onend = () => finish(play);
  speech.onerror = () => finish(play, true);
  button.removeAttribute("aria-busy");
  speechSynthesis.speak(speech);
}

export async function pronounce(button) {
  const repeat = active?.button === button;
  stopReading();
  if (repeat) return;
  const play = {button};
  active = play;
  button.parentElement.querySelector(".listen-error")?.remove();
  button.setAttribute("aria-pressed", "true");
  button.setAttribute("aria-busy", "true");
  try {
    // Resume during the tap, before fetching, to unlock playback on mobile Safari.
    if (!context || context.state === "closed") {
      // Treat these explicit, user-requested clips as media on iOS.
      try {
        if (navigator.audioSession?.type === "auto") navigator.audioSession.type = "playback";
      } catch { /* Audio playback can still work with the default session. */ }
      const Audio = window.AudioContext || window.webkitAudioContext;
      context = new Audio();
    }
    const [bytes] = await Promise.all([
      clip(button.dataset.voice, button.querySelector("i").textContent), context.resume()
    ]);
    if (active !== play) return;
    const buffer = await context.decodeAudioData(bytes);
    if (active !== play) return;
    if (!button.isConnected) return stopReading();
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => finish(play);
    source.start();
    play.source = source;
    button.removeAttribute("aria-busy");
  } catch {
    if (active === play) localVoice(play);
  }
}
