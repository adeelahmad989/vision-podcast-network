import { createContext, useContext, useRef, useState, useCallback, ReactNode } from "react";

export interface AudioEpisode {
  id: string;
  title: string;
  divisionName?: string;
  audioUrl: string;
  thumbnail?: string;
  duration?: string;
}

interface AudioContextValue {
  episode: AudioEpisode | null;
  queue: AudioEpisode[];
  queueIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  play: (episode: AudioEpisode) => void;
  addToQueue: (episode: AudioEpisode) => void;
  playNext: () => void;
  playPrev: () => void;
  removeFromQueue: (id: string) => void;
  clearQueue: () => void;
  togglePlayPause: () => void;
  seek: (time: number) => void;
  setVolume: (v: number) => void;
  close: () => void;
  audioRef: React.RefObject<HTMLAudioElement>;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [queue, setQueue] = useState<AudioEpisode[]>([]);
  const [queueIndex, setQueueIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);

  const episode = queueIndex >= 0 && queueIndex < queue.length ? queue[queueIndex] : null;

  const playAtIndex = useCallback((idx: number, newQueue?: AudioEpisode[]) => {
    const q = newQueue ?? queue;
    if (idx < 0 || idx >= q.length) return;
    setQueueIndex(idx);
    setCurrentTime(0);
    setDuration(0);
  }, [queue]);

  // Play a single episode — replaces current track, keeps rest of queue
  const play = useCallback((ep: AudioEpisode) => {
    setQueue((prev) => {
      const existingIdx = prev.findIndex((e) => e.id === ep.id);
      if (existingIdx !== -1) {
        setQueueIndex(existingIdx);
        setCurrentTime(0);
        setDuration(0);
        return prev;
      }
      // Insert at front (after current index if playing, otherwise at 0)
      const newQueue = [ep, ...prev];
      setQueueIndex(0);
      setCurrentTime(0);
      setDuration(0);
      return newQueue;
    });
  }, []);

  // Add episode to end of queue without switching to it
  const addToQueue = useCallback((ep: AudioEpisode) => {
    setQueue((prev) => {
      if (prev.find((e) => e.id === ep.id)) return prev;
      const newQueue = [...prev, ep];
      // If nothing is playing yet, start playing this episode
      if (prev.length === 0) {
        setQueueIndex(0);
        setCurrentTime(0);
        setDuration(0);
      }
      return newQueue;
    });
  }, []);

  const playNext = useCallback(() => {
    setQueue((q) => {
      if (queueIndex < q.length - 1) {
        const next = queueIndex + 1;
        setQueueIndex(next);
        setCurrentTime(0);
        setDuration(0);
      }
      return q;
    });
  }, [queueIndex]);

  const playPrev = useCallback(() => {
    const audio = audioRef.current;
    // If more than 3s in, restart current; otherwise go to previous
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    if (queueIndex > 0) {
      setQueueIndex(queueIndex - 1);
      setCurrentTime(0);
      setDuration(0);
    }
  }, [queueIndex]);

  const removeFromQueue = useCallback((id: string) => {
    setQueue((prev) => {
      const idx = prev.findIndex((e) => e.id === id);
      if (idx === -1) return prev;
      const next = prev.filter((e) => e.id !== id);
      // Adjust current index
      if (idx < queueIndex) setQueueIndex((i) => i - 1);
      else if (idx === queueIndex) {
        if (next.length === 0) {
          setQueueIndex(-1);
          const audio = audioRef.current;
          if (audio) { audio.pause(); audio.src = ""; }
          setIsPlaying(false);
        } else {
          setQueueIndex(Math.min(queueIndex, next.length - 1));
          setCurrentTime(0);
          setDuration(0);
        }
      }
      return next;
    });
  }, [queueIndex]);

  const clearQueue = useCallback(() => {
    const audio = audioRef.current;
    if (audio) { audio.pause(); audio.src = ""; }
    setQueue([]);
    setQueueIndex(-1);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [isPlaying]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    if (audio) audio.volume = v;
    setVolumeState(v);
  }, []);

  const close = useCallback(() => {
    clearQueue();
  }, [clearQueue]);

  const handleEnded = useCallback(() => {
    setIsPlaying(false);
    // Auto-advance to next
    setQueue((q) => {
      if (queueIndex < q.length - 1) {
        setQueueIndex(queueIndex + 1);
        setCurrentTime(0);
        setDuration(0);
      }
      return q;
    });
  }, [queueIndex]);

  return (
    <AudioContext.Provider value={{
      episode, queue, queueIndex, isPlaying, currentTime, duration, volume,
      play, addToQueue, playNext, playPrev, removeFromQueue, clearQueue,
      togglePlayPause, seek, setVolume, close, audioRef,
    }}>
      <audio
        ref={audioRef}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
        onDurationChange={() => setDuration(audioRef.current?.duration ?? 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
      />
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
};
