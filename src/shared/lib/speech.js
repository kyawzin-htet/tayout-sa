// Reads Chinese text aloud with the browser's speech synthesis, if available.
// lang: 'zh-CN' for simplified, 'zh-TW' for traditional.
export function speak(text, lang = 'zh-CN') {
  try {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang
    u.rate = 0.75
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
  } catch {
    /* speech not available */
  }
}

// Speaks a chart or practice item in its script's accent.
export const speakItem = (item) => speak(item.j, item.script === 'trad' ? 'zh-TW' : 'zh-CN')
