export function speakEnglish(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    alert("当前浏览器不支持语音播放");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.75;
  utterance.pitch = 1.05;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

export function simpleScore(target: string, spoken: string) {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, "").trim();
  const a = clean(target);
  const b = clean(spoken);
  if (!b) return 0;
  if (a === b) return 96;
  const targetWords = a.split(/\s+/);
  const spokenWords = b.split(/\s+/);
  const hit = targetWords.filter((w) => spokenWords.includes(w)).length;
  return Math.max(45, Math.round((hit / targetWords.length) * 90));
}
