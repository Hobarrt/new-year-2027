const envelope = document.getElementById('envelope');
const letterContent = document.getElementById('letter-content');
const hint = document.getElementById('envelope-hint');

if (envelope && letterContent) {
  envelope.addEventListener('click', () => {
    const isOpen = envelope.getAttribute('aria-expanded') === 'true';
    if (isOpen) return;

    envelope.setAttribute('aria-expanded', 'true');
    envelope.classList.add('open');
    envelope.querySelector('.envelope-label').textContent = 'Suratnya sudah terbuka ♡';
    hint.textContent = 'Sekarang baca surat dari aku yaa 🤍';
    letterContent.hidden = false;

    setTimeout(() => {
      const letter = document.getElementById('letter');
      if (letter) {
        letter.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        letter.focus({ preventScroll: true });
      }
    }, 750);
  });
}

const photo = document.getElementById('memory-photo');
const placeholder = document.getElementById('photo-placeholder');
if (photo && placeholder) {
  photo.addEventListener('load', () => {
    photo.hidden = false;
    placeholder.hidden = true;
  });
  photo.addEventListener('error', () => {
    photo.hidden = true;
    placeholder.hidden = false;
  });
  if (photo.complete && photo.naturalWidth > 0) {
    photo.hidden = false;
    placeholder.hidden = true;
  }
}

const song = document.getElementById('song');
const audioNote = document.getElementById('audio-note');
if (song && audioNote) {
  song.addEventListener('loadedmetadata', () => { audioNote.textContent = 'Tekan tombol play untuk mendengarkan ♡'; });
  song.addEventListener('error', () => { audioNote.textContent = 'File lagu belum ditemukan. Tambahkan lagu.mp3 ke assets/audio.'; }, true);
}
