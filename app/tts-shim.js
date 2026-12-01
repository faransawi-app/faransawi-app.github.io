/* Faransawi WebView TTS bridge shim.
   Inactive in normal browsers (window.AndroidTTS only exists inside the Android wrapper). */
(function () {
  if (!window.AndroidTTS) return;
  function U(text) {
    this.text = text; this.lang = 'fr-FR'; this.rate = 1; this.pitch = 1; this.volume = 1;
    this.voice = null; this.onend = null; this.onerror = null;
    this.onstart = null; this.onpause = null; this.onresume = null; this.onmark = null; this.onboundary = null;
  }
  window.SpeechSynthesisUtterance = U;
  var seq = 0, current = null;
  window.__faransawiTtsDone = function (id) {
    if (current && current.id === id) {
      var u = current.u; current = null;
      if (u && u.onend) { try { u.onend(); } catch (e) {} }
    }
  };
  window.speechSynthesis = {
    speak: function (u) {
      var id = ++seq;
      current = { u: u, id: id };
      try { window.AndroidTTS.speak(String(u.text || ''), u.lang || 'fr-FR', (u.rate || 1), id); }
      catch (e) { current = null; if (u.onerror) { try { u.onerror(); } catch (e2) {} } }
    },
    cancel: function () { current = null; try { window.AndroidTTS.stop(); } catch (e) {} },
    pause: function () {}, resume: function () {},
    getVoices: function () {
      return [
        { name: 'French (France)', lang: 'fr-FR', default: true, localService: true, voiceURI: 'fr-FR' },
        { name: 'French (Canada)', lang: 'fr-CA', default: false, localService: true, voiceURI: 'fr-CA' }
      ];
    },
    speaking: false, pending: false, paused: false,
    onvoiceschanged: null,
    addEventListener: function () {}, removeEventListener: function () {}
  };
})();
