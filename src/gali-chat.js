// Gali's chat: the floating drawer, the inline chat and the /chatGali page.
// One history, one API (/api/gali) and one set of backup answers for all three.
(() => {
  const REQUEST_TIMEOUT_MS = 22000; // the server answers within 20 s
  const MAX_RECORDING_MS = 60000;
  const SLOW_RATE = 0.75;
  const galiAvatarHTML =
    '<img src="/src/assets/Illustration.png" alt="Gali" class="h-full w-full rounded-full object-cover" />';

  const isId = () => localStorage.getItem("gaulingo_lang") === "id";

  // Everything that comes from the user or the model goes through esc()
  const esc = (text) =>
    String(text ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  window.esc = esc; // script.js uses it for the search results
  // **word** in bold; escaped first, so the only tag here is our own
  const rich = (text) =>
    esc(text).replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="font-bold text-nila">$1</strong>',
    );

  // ---------- Focus in open layers (drawer here, menu in script.js) ----------
  // Tab goes round inside `layers` until the returned function is called. What
  // is behind them turns inert once they have opened: that restyles the whole
  // page, which would hold up the first frame of the opening.
  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select, [tabindex="0"]';
  window.trapFocus = (...layers) => {
    const behind = [...document.body.children].filter(
      (el) => !layers.includes(el) && !el.inert && !el.matches("script, style"),
    );
    const timer = setTimeout(() => behind.forEach((el) => (el.inert = true)), 1000);
    const onTab = (e) => {
      if (e.key !== "Tab") return;
      const stops = layers
        .flatMap((layer) => [...layer.querySelectorAll(FOCUSABLE)])
        .filter((el) => el.offsetParent && !el.closest("[inert]"));
      const now = stops.indexOf(document.activeElement);
      const isEdge = e.shiftKey ? now <= 0 : now === stops.length - 1;
      if (now !== -1 && !isEdge) return;
      e.preventDefault();
      stops.at(e.shiftKey ? -1 : 0)?.focus();
    };
    document.addEventListener("keydown", onTab);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onTab);
      behind.forEach((el) => (el.inert = false));
    };
  };

  if (!document.getElementById("gali-chat-style")) {
    const style = document.createElement("style");
    style.id = "gali-chat-style";
    style.textContent = `
      @keyframes galiBounce {
        0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
        40% { transform: translateY(-4px); opacity: 1; }
      }
      .gali-dot {
        width: 6px; height: 6px; border-radius: 999px;
        background-color: var(--color-nila, #243b7a);
        display: inline-block;
        animation: galiBounce 1.2s infinite ease-in-out;
      }
      .gali-dot:nth-child(2) { animation-delay: 0.2s; }
      .gali-dot:nth-child(3) { animation-delay: 0.4s; }
      @media (prefers-reduced-motion: reduce) {
        .gali-dot { animation: none; }
      }
    `;
    document.head.appendChild(style);
  }

  // ---------- Backup answers, for when the AI cannot be reached ----------
  const dummyAnswers = [
    {
      match: ["no spicy", "not spicy", "nggak pedas", "gak pedas", "tidak pedas", "pedes"],
      intro: "Easy! Say this to the seller:",
      phrase: "Nggak pedas, ya.",
      meaning: '"Not spicy, please."',
      tip: 'Tip: adding "ya" at the end makes it sound softer and friendlier.',
      id: {
        intro: "Gampang! Bilang aja gini ke penjualnya:",
        meaning: '"Tidak pedas, tolong."',
        tip: 'Tips: nambahin kata "ya" di akhir bikin kalimatnya terdengar lebih ramah.',
      },
    },
    {
      match: ["spicy", "pedas"],
      intro: "If you want it less spicy, say:",
      phrase: "Jangan terlalu pedas, ya.",
      meaning: '"Not too spicy, please."',
      tip: "The word **ya** at the end softens your tone.",
      id: {
        intro: "Kalau mau yang nggak terlalu pedas, bilang:",
        tip: "Kata **ya** di akhir bikin nadanya lebih halus.",
      },
    },
    {
      match: ["qris", "pay", "bayar"],
      intro: "Easy way to ask about cashless payment:",
      phrase: "Boleh pakai QRIS?",
      meaning: '"Can I pay with QRIS?"',
      tip: "Most cafes and stalls in Indonesia accept **QRIS**.",
      id: {
        intro: "Cara gampang tanya pembayaran nontunai:",
        tip: "Kebanyakan kafe dan warung sudah menerima **QRIS**.",
      },
    },
    {
      match: ["gas", "slang"],
      intro: "In casual Indonesian, people use it to say let's go:",
      phrase: "Gas!",
      meaning: "\"Let's go! / I'm in!\"",
      tip: "It literally means stepping on the **gas pedal**.",
      id: {
        intro: "Dalam obrolan santai, artinya ayo berangkat atau setuju:",
        tip: "Asalnya dari menginjak **pedal gas**.",
      },
    },
    {
      match: ["thank", "makasih", "terima kasih"],
      intro: "Warm and natural way to say thanks:",
      phrase: "Makasih banyak, ya!",
      meaning: '"Thanks a lot!"',
      tip: "For formal situations, use **Terima kasih**.",
      id: {
        intro: "Cara yang hangat dan natural buat bilang terima kasih:",
        tip: "Di situasi formal, pakai **Terima kasih**.",
      },
    },
    {
      match: ["bargain", "rude", "tawar", "nawar", "kurang", "cheaper", "murah"],
      intro: "Start soft, with a smile:",
      phrase: "Boleh kurang sedikit?",
      meaning: '"Could it be a little less?"',
      tip: "Tip: **sedikit** (a little) turns it into a request, not a demand.",
      id: {
        intro: "Mulai dengan santai sambil senyum:",
        tip: "Kata **sedikit** bikin kalimatnya terdengar kayak permintaan, bukan maksa.",
      },
    },
  ];
  const defaultAnswer = {
    intro: "Here is a polite starter phrase you can use:",
    phrase: "Permisi, mau tanya...",
    meaning: '"Excuse me, I\'d like to ask..."',
    tip: "Adding **Permisi** instantly makes you sound polite.",
    id: {
      intro: "Ini kalimat pembuka sopan yang bisa kamu pakai:",
      tip: "Kata **Permisi** langsung bikin kamu terdengar sopan.",
    },
  };

  function jawabanFallback(question) {
    const q = question.toLowerCase();
    const { id, match, ...reply } =
      dummyAnswers.find((item) => item.match.some((k) => q.includes(k))) ||
      defaultAnswer;
    return { ...reply, ...(isId() ? id : {}) };
  }

  const handleGaliFallback = (question) => ({
    ...jawabanFallback(question),
    language: "Indonesia",
    chips: [],
    note: isId()
      ? "Gali lagi sibuk, ini jawaban cadangan. Coba lagi sebentar ya."
      : "Gali is a little busy. Here's a backup answer. Please try again shortly.",
  });

  // ---------- API ----------
  // Adds to the history only when Gali really answered, always as a pair.
  async function askGali(question, history) {
    const message = { role: "user", parts: [{ text: question }] };
    try {
      const response = await fetch("/api/gali", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang: isId() ? "id" : "en",
          history: [...history.slice(-6), message],
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { reply } = await response.json();
      if (!reply?.phrase && !reply?.intro) throw new Error("empty reply");
      history.push(message, {
        role: "model",
        parts: [{ text: JSON.stringify(reply) }],
      });
      return reply;
    } catch (error) {
      console.warn("Gali backup answer:", error.message);
      return handleGaliFallback(question);
    }
  }

  // ---------- Bubbles ----------
  // "compact" for the drawer and the inline chat, "page" for /chatGali
  const actionsHTML = (reply, isCompact) => {
    const look = `cursor-pointer rounded-full border border-nila/40 text-left font-semibold text-nila transition-colors hover:bg-nila hover:text-white ${isCompact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"}`;
    const slower = reply.phrase
      ? `<button type="button" data-play-phrase="${esc(reply.phrase)}" data-play-dialect="${esc(reply.language || "Indonesia")}" data-play-rate="${SLOW_RATE}" class="${look}">${isId() ? "Lebih pelan" : "Say it slower"}</button>`
      : "";
    const chips = (Array.isArray(reply.chips) ? reply.chips : [])
      .slice(0, 2)
      .map((chip) => `<button type="button" data-gali-ask="${esc(chip)}" class="${look}">${esc(chip)}</button>`);
    return `<div class="gali-actions flex flex-wrap gap-2">${slower}${chips.join("")}</div>`;
  };

  const renderUserBubble = {
    compact: (text) => `
      <div class="flex justify-end">
        <div
          style="background-color: var(--color-nila, #243b7a); color: #ffffff"
          class="px-4 py-2.5 rounded-2xl rounded-br-xs text-xs font-medium max-w-[82%] leading-relaxed wrap-anywhere"
        >${esc(text)}</div>
      </div>
    `,
    page: (text) => `
      <div class="flex justify-end">
        <div class="bg-nila text-white px-5 py-3 rounded-[18px] rounded-br-sm text-[17px] leading-6.5 font-medium max-w-110 wrap-anywhere">${esc(text)}</div>
      </div>
    `,
  };

  const renderGaliBubble = {
    compact: (reply, withActions = true) => `
      <div class="flex flex-col gap-2">
        <div class="flex items-end gap-2.5">
          <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
          <div class="flex-1 min-w-0 border border-nila/15 rounded-2xl rounded-bl-xs p-3.5 bg-white shadow-2xs flex flex-col gap-2.5 wrap-anywhere">
            <p class="text-xs text-nila/85">${rich(reply.intro)}</p>
            ${
              reply.phrase
                ? `<div style="background-color: var(--color-krem, #f8f1e5)" class="p-3 rounded-xl flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-bold text-nila text-sm">${esc(reply.phrase)}</p>
                <p class="text-xs text-nila-redup mt-0.5">${esc(reply.meaning)}</p>
              </div>
              <button
                type="button"
                data-play-phrase="${esc(reply.phrase)}"
                data-play-dialect="${esc(reply.language || "Indonesia")}"
                style="background-color: var(--color-nila, #243b7a); color: #ffffff"
                class="w-9 h-9 rounded-full shrink-0 flex items-center justify-center hover:opacity-90 cursor-pointer"
                aria-label="${isId() ? "Putar audio" : "Play audio"}: ${esc(reply.phrase)}"
              >
                <i class="ph-fill ph-play text-xs"></i>
              </button>
            </div>`
                : ""
            }
            <p class="text-[11px] text-nila-redup leading-relaxed">${rich(reply.tip)}</p>
          </div>
        </div>
        <div class="flex flex-col gap-2 pl-9.5 empty:hidden">${reply.note ? `<p class="text-[11px] leading-relaxed text-nila-redup">${esc(reply.note)}</p>` : ""}${withActions ? actionsHTML(reply, true) : ""}</div>
      </div>
    `,
    page: (reply) => `
      <div class="flex max-w-160 items-start gap-3.5">
        <img
          src="/src/assets/Illustration.png"
          alt="Gali"
          class="size-8 shrink-0 rounded-full bg-pasir object-cover"
        />
        <div class="flex w-full min-w-0 flex-col gap-3 wrap-anywhere">
          <p class="pt-1 text-[17px] leading-6.5 font-medium text-nila">${rich(reply.intro)}</p>
          ${
            reply.phrase
              ? `<div class="flex items-center justify-between gap-4 rounded-[14px] bg-krem px-5 py-4">
            <div class="flex min-w-0 flex-col gap-0.5">
              <p class="text-2xl leading-7.5 font-bold tracking-[-0.01em] text-nila max-md:text-xl">${esc(reply.phrase)}</p>
              <p class="text-sm leading-5 font-medium text-nila-redup">${esc(reply.meaning)}</p>
            </div>
            <button
              type="button"
              data-play-phrase="${esc(reply.phrase)}"
              data-play-dialect="${esc(reply.language || "Indonesia")}"
              aria-label="${isId() ? "Putar audio" : "Play audio"}: ${esc(reply.phrase)}"
              class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-nila text-white transition-colors hover:bg-biru-aksen"
            >
              <i class="ph-fill ph-play text-sm"></i>
            </button>
          </div>`
              : ""
          }
          <p class="text-sm leading-5 font-medium text-nila-redup">${rich(reply.tip)}</p>
          ${reply.note ? `<p class="text-[13px] leading-5 font-medium text-nila-redup">${esc(reply.note)}</p>` : ""}
          ${actionsHTML(reply, false)}
        </div>
      </div>
    `,
  };

  const typingHTML = {
    compact: () => `
      <div aria-hidden="true" class="gali-typing-row flex items-center gap-2.5">
        <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
        <div class="border border-nila/15 rounded-2xl px-4 py-3 bg-white flex items-center gap-1.5">
          <span class="gali-dot"></span>
          <span class="gali-dot"></span>
          <span class="gali-dot"></span>
        </div>
      </div>
    `,
    page: () => `
      <div aria-hidden="true" class="gali-typing-row flex items-center gap-3 max-w-xl opacity-70">
        <img
          src="/src/assets/Illustration.png"
          alt="Gali"
          class="w-8 h-8 rounded-full object-cover shrink-0 bg-pasir"
        />
        <p class="text-sm font-medium text-nila italic">${isId() ? "Gali lagi ngetik..." : "Gali is typing..."}</p>
      </div>
    `,
  };
  const showTypingIndicator = (box, look) => {
    box.insertAdjacentHTML("beforeend", typingHTML[look]());
    box.setAttribute("aria-busy", "true");
  };
  const hideTypingIndicator = (box) => {
    box.querySelector(".gali-typing-row")?.remove();
    box.removeAttribute("aria-busy");
  };

  // ---------- One conversation ----------
  const SLOWER = /^(please )?(say it slower|slower|(coba |putar )?(lebih pelan|pelan-pelan))( please| dong| ya)?[.!]*$/i;

  /** box: message list, look: "compact" | "page", intro(): runs before the first message */
  const createChat = ({ box, input, look, intro }) => {
    let history = [];
    let pending = null; // the question being answered

    const add = (html) => {
      box.insertAdjacentHTML("beforeend", html);
      box.scrollTop = box.scrollHeight;
    };
    const send = async (text) => {
      const question = text.trim();
      if (!question) return;
      if (pending) {
        if (input) input.value = question; // keep it for after this answer
        return;
      }

      // Replays the last answer; no request to the AI
      const lastAnswer = [
        ...box.querySelectorAll("[data-play-phrase]:not([data-play-rate])"),
      ].at(-1);
      if (lastAnswer && SLOWER.test(question)) {
        const { playPhrase, playDialect } = lastAnswer.dataset;
        add(renderUserBubble[look](question));
        window.playGaliAudio(playPhrase, SLOW_RATE, lastAnswer, playDialect);
        return;
      }

      const mine = (pending = {});
      intro?.();
      box.querySelector(".gali-actions")?.remove(); // only under the last answer
      add(renderUserBubble[look](question));
      showTypingIndicator(box, look);
      box.scrollTop = box.scrollHeight;

      const reply = await askGali(question, history);
      if (pending !== mine) return; // the chat was cleared meanwhile
      pending = null;
      hideTypingIndicator(box);
      add(renderGaliBubble[look](reply));
    };
    const reset = () => {
      history = [];
      pending = null;
      hideTypingIndicator(box);
    };

    box.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-gali-ask]");
      if (chip) send(chip.dataset.galiAsk);
    });
    return { send, reset };
  };

  const sendInput = (chat, input) => {
    const text = input.value.trim();
    if (!text) return input.focus();
    input.value = "";
    chat.send(text); // puts the text back if an answer is still on its way
  };

  function ensureGaliChatUI() {
    const isId = (localStorage.getItem("gaulingo_lang") || "en") === "id";

    // Not on /chatGali: the chat is already open there, and on a phone the
    // button covered its send button
    const hasPageChat = document.getElementById("gali-chat-form");
    if (!hasPageChat && !document.getElementById("gali-floating-trigger")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <button
            id="gali-floating-trigger"
            type="button"
            aria-controls="gali-drawer"
            aria-expanded="false"
            aria-label="${isId ? "Tanya Gali, buka chat" : "Ask Gali, open chat"}"
            class="group gali-float fixed right-7 z-50 flex cursor-pointer flex-row-reverse items-center gap-2 border-0 bg-transparent p-0 text-left max-md:right-4"
            data-open-gali
          >
            <span class="gali-avatar-slot h-15 w-15 shrink-0 overflow-hidden rounded-full border-4 border-nila bg-pasir shadow-xl transition-transform group-hover:scale-105 max-md:size-13 max-md:border-3"></span>
            <span class="rounded-full bg-white px-4 py-2 text-sm font-bold text-nila shadow-xl transition-colors group-hover:bg-nila group-hover:text-white max-md:hidden">
              ${isId ? "Tanya Gali" : "Ask Gali"}
            </span>
          </button>
        `,
      );
    }

    if (!document.getElementById("gali-drawer-backdrop")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div id="gali-drawer-backdrop" class="fixed inset-0 z-110 hidden bg-nila/35"></div>',
      );
    }

    if (!document.getElementById("gali-drawer")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <div
            id="gali-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="${isId ? "Chat dengan Gali" : "Chat with Gali"}"
            aria-hidden="true"
            tabindex="-1"
            class="fixed right-6 bottom-6 z-120 hidden h-160 w-100 max-h-[86vh] flex-col overflow-hidden rounded-3xl border border-nila/10 bg-white shadow-2xl max-md:inset-0 max-md:h-full max-md:max-h-full max-md:w-full max-md:rounded-none outline-none"
          >
            <div class="flex shrink-0 items-center justify-between border-b border-nila/10 bg-white px-5 py-4">
              <div class="flex items-center gap-3">
                <div class="gali-avatar-slot h-10 w-10 shrink-0"></div>
                <div>
                  <p class="text-sm font-bold leading-tight text-nila">Gali</p>
                  <p class="mt-0.5 flex items-center gap-1.5 text-xs text-nila-redup">
                    <span class="inline-block h-2 w-2 rounded-full bg-hijau"></span>
                    ${isId ? "Online · membalas dalam ID & EN" : "Online · replies in EN & ID"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                id="gali-drawer-close"
                class="flex size-11 -mr-2 cursor-pointer items-center justify-center rounded-full bg-krem text-sm font-bold text-nila hover:opacity-80"
                aria-label="${isId ? "Tutup chat" : "Close chat"}"
              >
                ✕
              </button>
            </div>
            <div id="gali-drawer-body" role="log" aria-label="Chat" tabindex="0" class="flex flex-1 flex-col gap-3.5 overflow-y-auto bg-white p-5"></div>
            <form id="gali-drawer-form" class="flex shrink-0 items-center gap-2 border-t border-nila/10 bg-white p-3.5">
              <input
                id="gali-drawer-input"
                type="text"
                aria-label="${isId ? "Pertanyaan untuk Gali" : "Your question for Gali"}"
                autocomplete="off"
                placeholder="${isId ? "Tanya apa aja ke Gali..." : "Ask Gali anything..."}"
                style="background-color: var(--color-krem, #f8f1e5); border-radius: 9999px;"
                class="w-full rounded-full bg-krem px-4 py-2.5 text-sm text-nila outline-none placeholder:text-nila-redup max-md:text-base"
              />
              <button
                type="button"
                data-gali-mic="drawer"
                style="background-color: var(--color-krem, #f8f1e5); border-radius: 9999px;"
                class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-krem text-nila hover:opacity-80"
                aria-label="${isId ? "Input suara" : "Voice input"}"
              >
                <i class="ph ph-microphone text-base"></i>
              </button>
              <button
                type="submit"
                style="background-color: var(--color-nila, #243b7a); color: #ffffff; border-radius: 9999px;"
                class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-nila text-white hover:opacity-90"
                aria-label="${isId ? "Kirim pesan" : "Send message"}"
              >
                <i class="ph ph-arrow-right text-base"></i>
              </button>
            </form>
          </div>
        `,
      );
    }
  }

  const drawerEmptyHTML = () =>
    isId()
      ? `
      <div class="my-auto flex flex-col items-center text-center gap-3 py-4">
        <div class="w-16 h-16">${galiAvatarHTML}</div>
        <h4 class="font-bold text-nila text-lg">Halo! Aku Gali.</h4>
        <p class="text-xs text-nila/75 max-w-65 leading-relaxed">
          Tanya aku cara ngomong apa aja. Beberapa contoh yang bisa kamu coba:
        </p>
        <div class="w-full flex flex-col gap-2 mt-2">
          <p class="text-[11px] font-bold tracking-wider text-nila-redup uppercase text-left">
            COBA TANYAKAN
          </p>
          <button type="button" data-gali-ask="Gimana cara menawar harga dengan sopan?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            Gimana cara menawar harga dengan sopan?
          </button>
          <button type="button" data-gali-ask="Panggilan Bu atau Mbak, kapan pakainya?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            Panggilan Bu atau Mbak, kapan pakainya?
          </button>
          <button type="button" data-gali-ask='Gimana cara bilang "nggak usah pakai kantong plastik"?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            Gimana cara bilang "nggak usah pakai kantong plastik"?
          </button>
          <button type="button" data-gali-ask='Apa arti kata "kembalian"?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            Apa arti kata "kembalian"?
          </button>
        </div>
        <p class="text-[11px] text-nila-redup mt-2">
          Gali bisa saja salah. Pastikan informasi penting dengan warga lokal.
        </p>
      </div>
    `
      : `
      <div class="my-auto flex flex-col items-center text-center gap-3 py-4">
        <div class="w-16 h-16">${galiAvatarHTML}</div>
        <h4 class="font-bold text-nila text-lg">Hi! I'm Gali.</h4>
        <p class="text-xs text-nila/75 max-w-65 leading-relaxed">
          Ask me how to say anything. A few good ones to start with on this page:
        </p>
        <div class="w-full flex flex-col gap-2 mt-2">
          <p class="text-[11px] font-bold tracking-wider text-nila-redup uppercase text-left">
            TRY ASKING
          </p>
          <button type="button" data-gali-ask="How do I bargain politely?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            How do I bargain politely?
          </button>
          <button type="button" data-gali-ask="Bu or Mbak, which one do I use?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            Bu or Mbak, which one do I use?
          </button>
          <button type="button" data-gali-ask='How do I say "no plastic bag"?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            How do I say "no plastic bag"?
          </button>
          <button type="button" data-gali-ask='What does "kembalian" mean?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">
            What does "kembalian" mean?
          </button>
        </div>
        <p class="text-[11px] text-nila-redup mt-2">
          Gali can make mistakes. Check important info with a local.
        </p>
      </div>
    `;

  const greetingHTML = (text) => `
    <div class="flex items-end gap-2.5">
      <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
      <div class="border border-nila/15 rounded-2xl rounded-bl-xs p-3.5 text-xs text-nila/85 max-w-[82%]">${text}</div>
    </div>
  `;

  // ---------- Microphone of the drawer and the inline chat ----------
  let isMicBusy = false; // asking for permission, or turning a recording into text
  function recordQuestion(micBtn, targetInput) {
    const currentUiLang = localStorage.getItem("gaulingo_lang") || "en";
    // Not read from the input: that may still show a message from last time
    const oldPlaceholder =
      currentUiLang === "id"
        ? "Tanya apa aja ke Gali..."
        : "Ask Gali anything...";

    if (window._galiActiveRecorder) {
      window._galiActiveRecorder.stop();
      return;
    }

    if (window._galiActiveRec) {
      window._galiActiveRec.stop();
      return;
    }
    if (isMicBusy) return;

    const startMediaRecorder = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        if (targetInput) {
          targetInput.placeholder =
            currentUiLang === "id"
              ? "Browser ini tidak mendukung mikrofon"
              : "This browser has no microphone access";
        }
        return;
      }

      isMicBusy = true;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        if (micBtn.closest('[aria-hidden="true"]')) {
          stream.getTracks().forEach((t) => t.stop()); // closed meanwhile
          return;
        }
        const chunks = [];
        const recorder = new MediaRecorder(stream);
        window._galiActiveRecorder = recorder;

        micBtn.style.backgroundColor = "var(--color-terakota)";
        micBtn.style.color = "#ffffff";
        if (targetInput) {
          targetInput.value = "";
          targetInput.placeholder =
            currentUiLang === "id"
              ? "Lagi ngerekam... klik mic lagi kalau udah selesai"
              : "Recording... click mic again when done";
        }

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };

        recorder.onstop = async () => {
          window._galiActiveRecorder = null;
          clearTimeout(limit);
          stream.getTracks().forEach((t) => t.stop());
          micBtn.style.backgroundColor = "var(--color-krem)";
          micBtn.style.color = "var(--color-nila)";

          const rawMime = recorder.mimeType || "audio/webm";
          const audioBlob = new Blob(chunks, { type: rawMime });

          if (audioBlob.size < 500) {
            if (targetInput) targetInput.placeholder = oldPlaceholder;
            return;
          }

          if (targetInput) {
            targetInput.placeholder =
              currentUiLang === "id"
                ? "Lagi ngubah suara jadi teks..."
                : "Transcribing your voice...";
          }

          isMicBusy = true;
          try {
            const audioBase64 = await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () =>
                resolve(String(reader.result).split(",")[1]);
              reader.onerror = reject;
              reader.readAsDataURL(audioBlob);
            });

            const res = await fetch("/api/gali", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                mode: "transcribe",
                audioBase64,
                mimeType: rawMime,
              }),
              signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok)
              throw new Error(data.error || `HTTP ${res.status}`);

            if (targetInput) {
              targetInput.placeholder = oldPlaceholder;
              if (data.transcript) {
                targetInput.value = data.transcript;
                targetInput.focus();
              }
            }
          } catch (_) {
            if (targetInput) {
              targetInput.placeholder =
                currentUiLang === "id"
                  ? "Suara belum ketangkep, coba ulang atau ketik ya"
                  : "Didn't catch that, try again or type it";
            }
          } finally {
            isMicBusy = false;
          }
        };

        recorder.start();
        const limit = setTimeout(
          () => recorder.state === "recording" && recorder.stop(),
          MAX_RECORDING_MS,
        );
      } catch (permErr) {
        if (targetInput) {
          targetInput.placeholder =
            permErr.name === "NotFoundError"
              ? currentUiLang === "id"
                ? "Mikrofon nggak kedeteksi di perangkat ini"
                : "No microphone found on this device"
              : currentUiLang === "id"
                ? "Izinkan mikrofon di browser kamu"
                : "Allow the microphone in your browser";
        }
      } finally {
        isMicBusy = false;
      }
    };

    startMediaRecorder();
  }

  // ---------- Drawer and inline chat ----------
  function initGaliChats() {
    ensureGaliChatUI();
    document.querySelectorAll(".gali-avatar-slot").forEach((slot) => {
      slot.innerHTML = galiAvatarHTML;
    });

    const drawer = document.getElementById("gali-drawer");
    const backdrop = document.getElementById("gali-drawer-backdrop");
    const drawerBody = document.getElementById("gali-drawer-body");
    const drawerInput = document.getElementById("gali-drawer-input");
    const inlineBody = document.getElementById("inline-gali-messages");
    const inlineInput = document.getElementById("inline-gali-input");
    [inlineBody, drawerBody].forEach((box) => {
      if (!box) return;
      box.setAttribute("data-lenis-prevent", "");
      box.setAttribute("data-lenis-prevent-wheel", "");
      box.setAttribute("data-lenis-prevent-touch", "");
      box.style.overscrollBehavior = "contain";
    });

    drawerBody.innerHTML = drawerEmptyHTML();
    let isDrawerEmpty = true;
    const drawerChat = createChat({
      box: drawerBody,
      input: drawerInput,
      look: "compact",
      intro: () => {
        if (!isDrawerEmpty) return;
        isDrawerEmpty = false;
        drawerBody.innerHTML = greetingHTML(
          isId()
            ? "Halo! Mau dibantu terjemahin atau belajar frasa apa hari ini?"
            : "Hi! What phrase would you like to learn or translate today?",
        );
      },
    });

    let inlineChat = null;
    if (inlineBody && inlineInput) {
      inlineChat = createChat({ box: inlineBody, input: inlineInput, look: "compact" });
      const renderInlineDefault = () => {
        inlineChat.reset();
        inlineInput.placeholder = isId()
          ? "Tanya apa aja ke Gali..."
          : "Ask Gali anything...";
        inlineBody.innerHTML =
          greetingHTML(
            isId()
              ? "Halo! Aku Gali. Tanya aku gimana cara ngomong apa pun dalam bahasa Indonesia atau daerah."
              : "Halo! I'm Gali. Ask me how to say anything in Indonesian.",
          ) +
          renderUserBubble.compact(
            isId()
              ? "Gimana cara pesan makanan yang nggak pedas?"
              : "How do I ask for food that's not spicy?",
          ) +
          renderGaliBubble.compact(jawabanFallback("not spicy"), false);
      };
      renderInlineDefault();
      document
        .getElementById("inline-gali-reset")
        ?.addEventListener("click", renderInlineDefault);
      document.getElementById("inline-gali-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        sendInput(inlineChat, inlineInput);
      });
    }

    let opener = null; // gets the focus back when the drawer closes
    let releaseFocus = null;
    const setDrawer = (open) => {
      if (open === !!releaseFocus) return;
      if (open) {
        opener = document.activeElement;
        releaseFocus = window.trapFocus(drawer, backdrop);
      } else {
        window._galiActiveRecorder?.stop(); // never record behind a closed chat
        releaseFocus();
        releaseFocus = null;
        const target = opener?.isConnected && opener.offsetParent !== null ? opener : null;
        (target && target !== document.body
          ? target
          : document.getElementById("gali-floating-trigger")
        )?.focus({ preventScroll: true });
      }
      backdrop.style.display = open ? "block" : "none";
      drawer.style.display = open ? "flex" : "none";
      drawer.setAttribute("aria-hidden", String(!open));
      document
        .querySelectorAll("[data-open-gali]")
        .forEach((trigger) => trigger.setAttribute("aria-expanded", String(open)));
    };
    const openDrawer = (question = "") => {
      setDrawer(true);
      // With a question the answer comes first: no keyboard over it on phones
      if (question) {
        drawer.focus({ preventScroll: true });
        drawerChat.send(question);
      } else drawerInput.focus();
    };

    document.getElementById("gali-drawer-form").addEventListener("submit", (e) => {
      e.preventDefault();
      sendInput(drawerChat, drawerInput);
    });
    document
      .getElementById("gali-drawer-close")
      .addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.style.display === "flex") setDrawer(false);
    });

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-gali]");
      if (openBtn) {
        e.preventDefault();
        const { galiQuestion, galiQuestionId } = openBtn.dataset;
        openDrawer((isId() && galiQuestionId) || galiQuestion);
        return;
      }

      const anyBtn = e.target.closest("button, a");
      if (
        anyBtn &&
        !anyBtn.closest("#gali-drawer") &&
        !anyBtn.closest("#ai-buddy-section") &&
        ["ask gali", "chat with gali", "tanya gali", "chat dengan gali"].includes(
          anyBtn.textContent.trim().toLowerCase(),
        )
      ) {
        e.preventDefault();
        openDrawer();
        return;
      }

      const preset = e.target.closest("[data-gali-prompt]");
      if (preset) {
        inlineChat?.send(preset.textContent);
        return;
      }

      const mic = e.target.closest("[data-gali-mic]");
      if (mic)
        recordQuestion(mic, mic.dataset.galiMic === "drawer" ? drawerInput : inlineInput);
    });
  }

  // ---------- /chatGali ----------
  function initGaliPage() {
    const chatForm = document.getElementById("gali-chat-form");
    const chatInput = document.getElementById("gali-chat-input");
    const chatBody = document.getElementById("gali-chat-body");
    if (!chatForm || !chatInput || !chatBody) return;
    const chat = createChat({ box: chatBody, input: chatInput, look: "page" });

    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendInput(chat, chatInput);
    });
    document.querySelectorAll("[data-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .getElementById("chat-section")
          .scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
            block: "start",
          });
        chat.send((isId() && btn.dataset.promptId) || btn.dataset.prompt);
      });
    });
    document.getElementById("gali-reset-btn")?.addEventListener("click", () => {
      const text = translations[isId() ? "id" : "en"]; // script.js
      chat.reset();
      chatBody.innerHTML = `
        <div class="flex items-center justify-center gap-2 text-[13px] leading-4.5 font-bold tracking-[0.08em] uppercase">
          <i class="ph-bold ph-storefront text-base"></i>
          <span>${text.chat_today}</span>
        </div>
        <div class="flex max-w-160 items-start gap-3.5">
          <img
            src="/src/assets/Illustration.png"
            alt="Gali"
            class="size-8 shrink-0 rounded-full bg-pasir object-cover"
          />
          <p class="pt-1 text-[17px] leading-6.5 font-medium text-nila">
            ${text.chat_welcome}
          </p>
        </div>
      `;
    });
    initHoldToTalk(chatForm, chatInput);
  }

  // Voice input: hold the microphone while speaking, let go when done.
  function initHoldToTalk(chatForm, chatInput) {
    const chatMicBtn = chatForm.querySelector("[data-voice-input]");
    if (!chatMicBtn) return;
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const say = (en, id) => {
      chatInput.placeholder = isId() ? id : en;
    };
    const defaultPlaceholder = chatInput.placeholder;

    if (!SpeechRecognition) {
      chatMicBtn.addEventListener("click", () =>
        say(
          "Voice input needs Chrome or Edge",
          "Input suara butuh Chrome atau Edge",
        ),
      );
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      let listening = false;
      let failed = false;

      const showListening = (on) => {
        chatMicBtn.classList.toggle("bg-nila", on);
        chatMicBtn.classList.toggle("text-white", on);
        chatMicBtn.classList.toggle("bg-krem", !on);
        chatMicBtn.classList.toggle("text-nila", !on);
        chatMicBtn.classList.toggle("hover:bg-krem-tua", !on);
      };
      const start = () => {
        if (listening) return;
        recognition.lang = isId() ? "id-ID" : "en-US";
        try {
          recognition.start();
        } catch {
          return; // the previous recording is still closing
        }
        listening = true;
        failed = false;
        chatInput.value = "";
        showListening(true);
        say("Listening... hold to speak", "Mendengarkan... tahan sambil bicara");
      };
      const stop = () => listening && recognition.stop();

      chatMicBtn.style.touchAction = "none";
      chatMicBtn.addEventListener("pointerdown", (e) => {
        if (e.button === 0) start();
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach((type) =>
        chatMicBtn.addEventListener(type, stop),
      );
      chatMicBtn.addEventListener("contextmenu", (e) => e.preventDefault());
      // Keyboard has no hold: press once to start, again to stop
      chatMicBtn.addEventListener("click", (e) => {
        if (e.detail === 0) listening ? stop() : start();
      });

      recognition.onresult = (e) => {
        chatInput.value = [...e.results]
          .map((result) => result[0].transcript.trim())
          .join(" ");
      };
      recognition.onerror = (e) => {
        failed = true;
        if (e.error === "not-allowed") {
          say(
            "Allow the microphone in your browser",
            "Izinkan mikrofon di browser kamu",
          );
        } else if (e.error === "no-speech") {
          say("No speech detected, try again", "Suara tidak terdeteksi, coba lagi");
        } else {
          say(
            "Voice input failed, try again",
            "Input suara gagal, coba lagi",
          );
        }
      };
      recognition.onend = () => {
        listening = false;
        showListening(false);
        if (!failed) chatInput.placeholder = defaultPlaceholder;
        chatInput.focus();
      };
    }
  }

  // ---------- Floating button ----------
  // It can come to rest on a play button. Once scrolling stops it moves up a
  // little to where it covers no control, or steps aside when there is no room.
  function keepControlsFree() {
    const trigger = document.getElementById("gali-floating-trigger");
    if (!trigger) return;
    const MAX_LIFT = 112;
    const place = () => {
      // offset sizes: the entrance animation scales the button
      const { offsetWidth: width, offsetHeight: height } = trigger;
      const style = getComputedStyle(trigger);
      const left = innerWidth - parseFloat(style.right) - width;
      const base = innerHeight - parseFloat(style.getPropertyValue("--rest"));
      const controls = [
        ...document.querySelectorAll(
          "main :is(button, input, select, a.rounded-full, a.rounded-xl), footer button",
        ),
      ]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width && r.bottom > 0 && r.top < innerHeight && r.right > left);
      const isFree = (up) =>
        controls.every((r) => r.top > base - up || r.bottom < base - up - height);
      let lift = 0;
      while (lift <= MAX_LIFT && !isFree(lift)) lift += 8;
      const hasRoom = lift <= MAX_LIFT;
      trigger.style.setProperty("--lift", `${hasRoom ? lift : 0}px`);
      trigger.toggleAttribute("data-aside", !hasRoom);
    };
    let timers = [];
    const later = () => {
      timers.forEach(clearTimeout);
      // Again once the sections have finished sliding in
      timers = [140, 1300].map((ms) => setTimeout(place, ms));
    };
    addEventListener("scroll", later, { passive: true });
    addEventListener("resize", later, { passive: true });
    later();
  }

  const init = () => {
    initGaliChats();
    initGaliPage();
    keepControlsFree();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
