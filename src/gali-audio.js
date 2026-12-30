// The one audio player of Gaulingo, used by every page.
// Order: static file (audio/manifest.json), /api/speech, browser voice, toast.
//
// In HTML: <button data-play-phrase="Punten" data-play-dialect="Sunda"
//                  data-play-rate="0.75">
(() => {
  const STATIC_TIMEOUT_MS = 5000;
  const SPEECH_TIMEOUT_MS = 16000; // the server gives up after about 14 s
  const VOICE_TIMEOUT_MS = 3000;
  const SILENCE =
    "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQQAAAAAAAAA";

  const player = new Audio(); // one element, so iOS unlocks it only once
  let isUnlocked = false;
  let current = null;

  // ---------- Manifest: one request per page ----------
  let manifest = null;
  let manifestRequest = null;
  const loadManifest = () => {
    manifestRequest ||= fetch("/audio/manifest.json", {
      signal: AbortSignal.timeout(STATIC_TIMEOUT_MS),
    })
      .then((response) => (response.ok ? response.json() : {}))
      .catch(() => ({}))
      .then((data) => (manifest = data));
    return manifestRequest;
  };
  loadManifest();

  // ---------- Sources ----------
  // Each one resolves when the sound has ended and rejects if it never started.
  const withDeadline = (job, ms, run) =>
    new Promise((resolve, reject) => {
      const events = new AbortController();
      const close = (settle) => (value) => {
        clearTimeout(timer);
        events.abort();
        settle(value);
      };
      const done = close(resolve);
      const fail = close(reject);
      const timer = setTimeout(() => fail(new Error("timeout")), ms);
      job.signal.addEventListener("abort", () => fail(new Error("stopped")), {
        signal: events.signal,
      });
      run({
        done,
        fail,
        signal: events.signal,
        started: (seconds) => {
          clearTimeout(timer);
          job.started(seconds);
        },
      });
    });

  const playUrl = (job, url, ms) =>
    withDeadline(job, ms, ({ done, fail, started, signal }) => {
      let isStarted = false;
      const on = (type, run) => player.addEventListener(type, run, { signal });
      on("playing", () => {
        if (isStarted) return;
        isStarted = true;
        started(player.duration / job.rate);
      });
      on("ended", done);
      on("error", () => (isStarted ? done() : fail(new Error("audio error"))));
      player.src = url;
      player.preservesPitch = true;
      player.webkitPreservesPitch = true;
      player.defaultPlaybackRate = job.rate; // loading resets playbackRate to it
      player.playbackRate = job.rate;
      player.play().catch(fail);
    });

  const playSpeechApi = async (job, text, dialect) => {
    // Fetched whole: the CDN does not cache the range requests of <audio>
    const request = new AbortController();
    const stop = () => request.abort();
    const timer = setTimeout(stop, SPEECH_TIMEOUT_MS);
    job.signal.addEventListener("abort", stop);
    let url;
    try {
      const response = await fetch(
        `/api/speech?${new URLSearchParams({ text, lang: dialect })}`,
        { signal: request.signal },
      );
      if (!response.ok) throw new Error(`speech ${response.status}`);
      url = URL.createObjectURL(await response.blob());
    } finally {
      clearTimeout(timer);
      job.signal.removeEventListener("abort", stop);
    }
    try {
      if (job.signal.aborted) throw new Error("stopped");
      await playUrl(job, url, STATIC_TIMEOUT_MS);
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const playBrowserVoice = (job, text, dialect) =>
    withDeadline(job, VOICE_TIMEOUT_MS, ({ done, fail, started }) => {
      if (!("speechSynthesis" in window)) return fail(new Error("no voice"));
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = dialect === "English" ? "en-US" : "id-ID";
      speech.rate = job.rate;
      speech.onstart = () => started();
      speech.onend = done;
      speech.onerror = () => fail(new Error("voice error"));
      job.speech = speech; // Chrome drops the events of a collected utterance
      speechSynthesis.cancel();
      speechSynthesis.speak(speech);
    });

  // ---------- Button ----------
  const buttonStates = (button) => {
    if (!button) return () => {};
    const icon = button.querySelector("i");
    const original = icon?.className;
    const rest = original?.split(/\s+/).filter((c) => !c.startsWith("ph"));
    const spinner = document.createElement("i");
    spinner.className = "ph ph-spinner animate-spin mr-2";
    let timer;
    return (state) => {
      clearTimeout(timer);
      spinner.remove();
      if (icon) icon.className = original;
      button.removeAttribute("aria-busy");
      button.toggleAttribute("data-playing", state === "playing"); // motion.css
      if (state === "loading") {
        button.setAttribute("aria-busy", "true");
        // A static file starts at once; no spinner flash for it
        timer = setTimeout(() => {
          if (icon) icon.className = ["ph ph-spinner animate-spin", ...rest].join(" ");
          else button.prepend(spinner);
        }, 150);
      }
    };
  };

  // ---------- Toast ----------
  let toastTimer;
  const showToast = (en, id) => {
    let toast = document.getElementById("gali-toast");
    if (!toast) {
      toast = document.createElement("p");
      toast.id = "gali-toast";
      toast.setAttribute("role", "status");
      toast.className =
        "pointer-events-none fixed bottom-24 left-1/2 z-130 w-max max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-full bg-nila px-5 py-2.5 text-center text-sm font-bold text-white shadow-xl transition-opacity duration-200";
      document.body.append(toast);
    }
    toast.textContent = localStorage.getItem("gaulingo_lang") === "id" ? id : en;
    toast.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.style.opacity = "0"), 3200);
  };

  // ---------- Public ----------
  const stopGaliAudio = () => {
    current?.stop();
    current = null;
  };

  /**
   * Plays a phrase; a newer call replaces it. Resolves to true once it was
   * heard to the end, false if it was stopped or nothing could play it.
   * onStart(seconds) runs when the sound starts (seconds may be unknown).
   */
  async function playGaliAudio(
    text,
    rate = 1,
    button = null,
    dialect = "Indonesia",
    onStart = null,
  ) {
    const phrase = String(text || "").trim();
    if (!phrase) return false;
    stopGaliAudio();

    const abort = new AbortController();
    const show = buttonStates(button);
    const job = {
      rate,
      signal: abort.signal,
      started: (seconds) => {
        show("playing");
        onStart?.(Number.isFinite(seconds) ? seconds : null);
      },
      stop: () => {
        abort.abort();
        player.pause();
        window.speechSynthesis?.cancel();
        show();
      },
    };
    current = job;
    show("loading");

    const staticUrl = () => manifest?.[`${dialect}|${phrase}`];
    // iOS only allows sound that starts inside the tap: unlock before waiting
    if (!isUnlocked && !staticUrl()) {
      player.src = SILENCE;
      player.play().catch(() => {});
    }
    isUnlocked = true;
    if (!manifest) await loadManifest();

    const sources = [
      () => playSpeechApi(job, phrase, dialect),
      () => playBrowserVoice(job, phrase, dialect),
    ];
    const file = staticUrl();
    if (file) sources.unshift(() => playUrl(job, file, STATIC_TIMEOUT_MS));

    for (const play of sources) {
      if (job.signal.aborted) return false;
      try {
        await play();
        if (current === job) stopGaliAudio();
        return true;
      } catch (error) {
        if (job.signal.aborted) return false;
        console.warn("Gali audio, next source:", error.message);
        player.pause();
        show("loading");
      }
    }
    stopGaliAudio();
    showToast("Audio couldn't play", "Audio belum bisa diputar");
    return false;
  }

  window.playGaliAudio = playGaliAudio;
  window.stopGaliAudio = stopGaliAudio;
  window.showGaliToast = showToast;

  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-play-phrase]");
    if (!button || button.hasAttribute("aria-busy")) return;
    const { playPhrase, playRate, playDialect } = button.dataset;
    playGaliAudio(playPhrase, Number(playRate) || 1, button, playDialect);
  });
})();
