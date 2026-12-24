# ANTI-GPT

Set di file per bloccare crawler, fetcher e browser automatizzati di **Claude, Gemini, ChatGPT, Perplexity** e altri bot AI, lasciando passare i normali browser locali.

## Contenuto

1. `robots.txt`: da copiare nella root del sito (`tuosito.it/robots.txt`).
2. `.htaccess`: per hosting **Apache**, blocca con `403` gli User-Agent AI prima che scarichino l'HTML.
3. `nginx-ai-block.conf`: snippet equivalente per **Nginx** (da inserire nel blocco `server { ... }`).
4. `ai-shield.js`: script client-side da includere nell'`<head>` dell'HTML (`<script src="/ai-shield.js"></script>`) per bloccare eventuali browser cloud/headless che eseguono JS.
