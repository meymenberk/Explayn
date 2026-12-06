// Chat backend seam. The Claude API key must stay on a server, never in the app:
// set EXPO_PUBLIC_CHAT_URL to that server's endpoint ({messages} in, {reply} out).
export async function askBot(messages) {
  const url = process.env.EXPO_PUBLIC_CHAT_URL;
  if (!url) {
    await new Promise((r) => setTimeout(r, 700));
    return 'Demo mode: the Game Master is not connected yet. Once the chat server is set up, I will answer rules questions here.';
  }
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages }) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()).reply;
}
