// After a new version is published, a visitor whose browser still holds the old page can ask
// for script files that no longer exist. Reloading fetches the new page. Only one reload per
// minute, so a real outage can't cause a reload loop. Returns false when it didn't reload.
export function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem("reloaded-at") ?? 0)
    if (Date.now() - last < 60_000) return false
    sessionStorage.setItem("reloaded-at", String(Date.now()))
  } catch {
    return false
  }
  window.location.reload()
  return true
}
