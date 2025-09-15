import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Helper to fade in volume
  const fadeIn = (audio: HTMLAudioElement) => {
    audio.volume = 0;
    const targetVolume = 0.5;
    const step = 0.05; // volume increase per tick
    const interval = setInterval(() => {
      if (audio.volume < targetVolume) {
        audio.volume = Math.min(audio.volume + step, targetVolume);
      } else {
        clearInterval(interval);
      }
    }, 200); // every 200ms
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      // Try autoplay immediately
      audio.play()
        .then(() => fadeIn(audio))
        .catch(() => {
          console.log("Autoplay blocked. Waiting for user interaction...");
          const enableAudio = () => {
            audio.play().then(() => fadeIn(audio));
            document.removeEventListener("click", enableAudio);
          };
          document.addEventListener("click", enableAudio);
        });
    }
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/music/birthday.mp3"
      autoPlay
      loop
      playsInline
    />
  );
}
