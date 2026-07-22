// Firefox MV3 background script. Creates an Obsidian note via the native
// obsidian://new URI. No third-party Obsidian plugin required.

// Strip characters illegal in filenames / Obsidian note names.
function sanitizeFilename(title) {
  return (title || "Untitled")
    .replace(/[/\\?%*:|"<>#^[\]]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 150) || "Untitled";
}

function getFormattedDate() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function buildNote(title, url) {
  return `---
tags:
  - bookmark
url: ${url}
created_at: ${getFormattedDate()}
---

# ${title}
`;
}

browser.action.onClicked.addListener(async (tab) => {
  const settings = await browser.storage.sync.get({
    vault: "notes",
    folder: "Bookmarks",
  });
  // Tracks whether the user has already granted Firefox's one-time
  // "open Obsidian?" external-protocol prompt.
  const { primed = false } = await browser.storage.local.get("primed");

  // No vault configured yet — send user to settings instead of failing silently.
  if (!settings.vault) {
    await browser.runtime.openOptionsPage();
    return;
  }

  const title = tab.title || "Untitled";
  const fileName = `(Bookmark) ${sanitizeFilename(title)}.md`;

  const folder = settings.folder.replace(/^\/+|\/+$/g, "");
  const fullPath = folder ? `${folder}/${fileName}` : fileName;

  const uri =
    `obsidian://new?vault=${encodeURIComponent(settings.vault)}` +
    `&file=${encodeURIComponent(fullPath)}` +
    `&content=${encodeURIComponent(buildNote(title, tab.url))}` +
    `&silent=true`;

  // Open the protocol link in a throwaway tab so the page being bookmarked is
  // never navigated away from. On the FIRST ever use, keep the tab active and
  // alive long enough for the user to see and accept Firefox's one-time
  // "open Obsidian?" prompt (and tick "Always allow"). After that, fire it
  // silently in an inactive tab and close it fast.
  const scratch = await browser.tabs.create({ url: uri, active: !primed });
  setTimeout(() => {
    browser.tabs.remove(scratch.id).catch(() => {});
  }, primed ? 1500 : 20000);

  if (!primed) {
    await browser.storage.local.set({ primed: true });
  }
});
