document.addEventListener("DOMContentLoaded", async () => {
  const settings = await browser.storage.sync.get({
    vault: "notes",
    folder: "Bookmarks",
  });
  document.getElementById("vault").value = settings.vault;
  document.getElementById("folder").value = settings.folder;
});

document.getElementById("save").addEventListener("click", async () => {
  const vault = document.getElementById("vault").value.trim();
  const folder = document.getElementById("folder").value.trim();

  await browser.storage.sync.set({ vault, folder });

  const status = document.getElementById("status");
  status.textContent = vault ? "Settings saved!" : "Saved — but Vault Name is empty.";
  status.style.color = vault ? "#16a34a" : "#d97706";
  setTimeout(() => {
    status.textContent = "";
  }, 2500);
});
