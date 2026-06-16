const urlInput = document.getElementById("url");
const status = document.getElementById("status");

browser.storage.local.get({ searxngUrl: "" }).then(({ searxngUrl }) => {
  urlInput.value = searxngUrl;
});

document.getElementById("save").addEventListener("click", async () => {
  const raw = urlInput.value.trim();
  if (raw) {
    let parsed;
    try {
      parsed = new URL(raw);
    } catch {
      status.textContent = "Invalid URL";
      status.className = "err";
      return;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      status.textContent = "URL must start with http:// or https://";
      status.className = "err";
      return;
    }
  }
  await browser.storage.local.set({ searxngUrl: raw });
  status.textContent = "Saved ✓";
  status.className = "ok";
  setTimeout(() => {
    status.textContent = "";
    status.className = "";
  }, 2000);
});
