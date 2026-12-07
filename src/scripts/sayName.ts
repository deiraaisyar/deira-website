// Says the name when the blue "Deira" is clicked. A recording (profile.nameAudio) is used when there is one;
// otherwise the browser's own speech voice, preferring an Indonesian woman's voice.
import { isMuted } from './sound';

// Browsers don't report a voice's gender, so women's voices are recognised by name.
const FEMALE = /female|gadis|damayanti|google bahasa indonesia|google uk english female|google us english|samantha|zira|aria|jenny|karen|moira|tessa|victoria/i;

const button = document.querySelector<HTMLButtonElement>('#say-name');

function pickVoice() {
  const voices = speechSynthesis.getVoices();
  const indonesian = voices.filter(voice => voice.lang.toLowerCase().startsWith('id'));
  return indonesian.find(voice => FEMALE.test(voice.name)) ?? voices.find(voice => FEMALE.test(voice.name)) ?? indonesian[0];
}

function speak(text: string) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? 'id-ID';
  utterance.pitch = 1.2;
  utterance.rate = .85;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

if ('speechSynthesis' in window) speechSynthesis.getVoices(); // Voices load lazily; ask early.

button?.addEventListener('click', () => {
  if (isMuted()) return;
  const { say = '', audio } = button.dataset;
  if (audio) new Audio(audio).play().catch(() => speak(say));
  else speak(say);
});
