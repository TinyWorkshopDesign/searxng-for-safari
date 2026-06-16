const ENABLED_DEFAULT = true;

async function refreshBadge() {
  const { enabled } = await browser.storage.local.get({ enabled: ENABLED_DEFAULT });
  if (enabled) {
    await browser.action.setBadgeText({ text: "" });
  } else {
    await browser.action.setBadgeBackgroundColor({ color: "#d70015" });
    await browser.action.setBadgeText({ text: "OFF" });
  }
}

browser.runtime.onInstalled.addListener(refreshBadge);
browser.runtime.onStartup.addListener(refreshBadge);

browser.action.onClicked.addListener(async () => {
  const { enabled } = await browser.storage.local.get({ enabled: ENABLED_DEFAULT });
  await browser.storage.local.set({ enabled: !enabled });
  await refreshBadge();
});

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && "enabled" in changes) refreshBadge();
});
