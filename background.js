chrome.runtime.onMessage.addListener((msg, sender, send) => {
  if (!/^https?:/.test(msg.url)) return false;
  fetch(msg.url, { signal: AbortSignal.timeout(8000) })
    .then(async r => send({ status: r.status, responseText: await r.text() }))
    .catch(() => send(null));
  return true;
});
