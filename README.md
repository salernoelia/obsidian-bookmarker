# Obsidian Bookmarker

Minimal Firefox extension. Click toolbar icon → creates a Markdown note in your Obsidian vault for the current page. Uses the native `obsidian://new` URI — **no Obsidian plugin, no local server.**

## Note format

Filename: `Bookmark - <Page Title>.md`

```markdown
---
tags:
  - bookmark
url: <page url>
created_at: YYYY-MM-DD
---

# <Page Title>
```

## Install (temporary)

1. `about:debugging#/runtime/this-firefox`
2. **Load Temporary Add-on…** → pick `manifest.json`.
3. Open the extension's **Options** (Add-ons manager → gear → Preferences, or `about:addons`).
4. Set **Vault Name** (exact name shown in Obsidian) and optional **Target Folder**.
5. Click the toolbar icon on any page. First time, the OS asks to allow `obsidian://` links — accept, tick "always allow".

Temporary add-ons clear on Firefox restart. For a permanent install, package + sign via [AMO](https://addons.mozilla.org/developers/) or use Firefox Developer/ESR with unsigned add-ons allowed.

## Notes

- Obsidian must be installed and the vault name must match exactly.
- `silent=true` keeps Obsidian from stealing focus / jumping to the new note.
- The extension opens a hidden throwaway tab to fire the URI, then closes it, so the page you're bookmarking is never navigated away from.
- Existing file with same name: Obsidian appends a number (no overwrite).
