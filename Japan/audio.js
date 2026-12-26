/* Audio pronunciation (Web Speech TTS) & optional Speech-to-Text voice practice */
(function (global) {
  'use strict';

  const KanaAudio = {
    rate: 0.9,
    autoPlay: false,

    getJapaneseVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      return (
        voices.find(v => v.lang && v.lang.toLowerCase() === 'ja-jp') ||
        voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ja')) ||
        null
      );
    },

    speak(text, onDone) {
      if (!text) return { ok: false, reason: 'empty' };
      if (!('speechSynthesis' in window)) {
        return { ok: false, reason: 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียงอัตโนมัติ' };
      }

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ja-JP';
        utter.rate = this.rate;
        utter.pitch = 1;
        const jaVoice = this.getJapaneseVoice();
        if (jaVoice) utter.voice = jaVoice;
        if (typeof onDone === 'function') {
          utter.onend = onDone;
          utter.onerror = onDone;
        }
        window.speechSynthesis.speak(utter);
        return { ok: true, hasJaVoice: Boolean(jaVoice) };
      } catch (err) {
        return { ok: false, reason: 'ไม่สามารถเล่นเสียงได้ในขณะนี้' };
      }
    },

    supportsSpeechRecognition() {
      return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    },

    listenOnce(callbacks) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        if (callbacks && callbacks.onError) {
          callbacks.onError('เบราว์เซอร์นี้ไม่รองรับไมค์ถอดเสียง แนะนำใช้ Chrome หรือ Edge');
        }
        return null;
      }

      const rec = new SR();
      rec.lang = 'ja-JP';
      rec.interimResults = false;
      rec.maxAlternatives = 3;

      rec.onstart = () => callbacks && callbacks.onStart && callbacks.onStart();
      rec.onresult = (event) => {
        const res = event.results && event.results[0];
        if (!res) return;
        const alts = [];
        for (let i = 0; i < res.length; i++) {
          alts.push((res[i].transcript || '').trim());
        }
        if (callbacks && callbacks.onResult) callbacks.onResult(alts);
      };
      rec.onerror = (event) => {
        const code = event && event.error;
        let msg = 'ฟังเสียงไม่ทัน ลองพูดใหม่อีกครั้งนะ';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          msg = 'ยังไม่ได้อนุญาตการใช้ไมโครโฟน กรุณาเปิดสิทธิ์ไมค์ในเบราว์เซอร์แล้วลองใหม่';
        } else if (code === 'audio-capture') {
          msg = 'ไม่พบไมโครโฟนที่ใช้งานได้ กรุณาตรวจสอบอุปกรณ์เสียง';
        } else if (code === 'no-speech') {
          msg = 'ยังไม่ได้ยินเสียงพูด ลองกด Speak check แล้วพูดใหม่อีกครั้ง';
        }
        if (callbacks && callbacks.onError) callbacks.onError(msg);
      };
      rec.onend = () => callbacks && callbacks.onEnd && callbacks.onEnd();

      try {
        rec.start();
        return rec;
      } catch (e) {
        if (callbacks && callbacks.onError) callbacks.onError('เริ่มฟังเสียงไม่สำเร็จ');
        return null;
      }
    }
  };

  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }

  global.KanaAudio = KanaAudio;
})(window);
