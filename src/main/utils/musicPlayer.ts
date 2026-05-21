let musicAudio: HTMLAudioElement | null = null;

export const getMusicAudio = () => {
  if (!musicAudio) {
    musicAudio = new Audio('/assets/MUSICA.mp3');
    musicAudio.loop = true;
    musicAudio.preload = 'auto';
    musicAudio.volume = 0.5;
  }

  return musicAudio;
};

export const playMusic = async () => {
  const audio = getMusicAudio();

  if (!audio.paused) {
    return;
  }

  try {
    await audio.play();
  } catch (error) {
    console.warn('No se pudo reproducir la música:', error);
  }
};

export const pauseMusic = () => {
  if (!musicAudio) {
    return;
  }

  musicAudio.pause();
};
