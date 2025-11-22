import { useState, useEffect } from 'react';

/**
 * Saat ve tarih gösterimi için hook
 */
export const useClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return time;
};

/**
 * Klavye kısayolları için hook
 * @param {Object} keys - { key: callback } formatında klavye dinleyicileri
 */
export const useKeyPress = (keys) => {
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Input veya textarea içindeyken kısayolları devre dışı bırak
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }

      const key = event.key.toLowerCase();
      if (keys[key]) {
        event.preventDefault();
        keys[key]();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [keys]);
};

/**
 * Tam ekran modu için hook
 */
export const useFullScreen = () => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullScreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullScreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullScreenChange);
  }, []);

  return { isFullScreen, toggleFullScreen };
};

/**
 * Bildirim sesi çalma hook
 */
export const useNotificationSound = () => {
  const playNotificationSound = () => {
    // Web Audio API ile kısa, yumuşak bir bildirim sesi
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Yumuşak bir "ding" sesi
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    // Ses seviyesi düşük (0.1)
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  };

  return { playNotificationSound };
};
