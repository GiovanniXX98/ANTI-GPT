(function () {
  const CONFIG = {
    mode: "block", // "block" per bloccare, "log" per testare in console
    blockMessage: "Accesso automatizzato non consentito."
  };

  const AI_UA_REGEX = /(ClaudeBot|Claude-User|Claude-SearchBot|GPTBot|ChatGPT-User|OAI-SearchBot|Google-Extended|PerplexityBot|HeadlessChrome)/i;

  function isAutomatedBrowser() {
    const ua = navigator.userAgent || "";
    if (AI_UA_REGEX.test(ua)) return "ai-user-agent";
    if (navigator.webdriver === true) return "webdriver";

    // Tracce tipiche di ChromeDriver / Playwright / Puppeteer
    const hasCdc = Object.keys(window).some((k) => k.startsWith("cdc_") || k.startsWith("$cdc_"));
    if (hasCdc) return "cdc-automation";

    return null;
  }

  function blockPage(reason) {
    if (CONFIG.mode === "log") {
      console.warn("[AI-Shield] Rilevato:", reason);
      return;
    }

    document.documentElement.innerHTML =
      `<head><title>403 Forbidden</title></head>` +
      `<body style="font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#111;color:#eee;">` +
      `<div style="text-align:center"><h1>403</h1><p>${CONFIG.blockMessage}</p></div>` +
      `</body>`;
    window.stop();
  }

  const reason = isAutomatedBrowser();
  if (reason) {
    blockPage(reason);
  }
})();
