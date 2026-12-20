const openLetter = document.getElementById('openLetter');
const letter = document.getElementById('letter');
openLetter.addEventListener('click', () => {
  letter.classList.toggle('show');
  openLetter.textContent = letter.classList.contains('show') ? 'Close my letter ðŸ’—' : 'Open my letter ðŸ’Œ';
});

const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
musicBtn.addEventListener('click', async () => {
  try {
    if (music.paused) {
      await music.play();
      musicBtn.textContent = 'â…¡ Pause our song';
    } else {
      music.pause();
      musicBtn.textContent = 'â™« Play our song';
    }
  } catch (error) {
    alert('Please add your music file at music/our-song.mp3 and try again.');
  }
});

