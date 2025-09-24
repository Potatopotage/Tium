import { useState, useEffect } from 'react';

// useInstallPrompt : 홈화면에 추가 모달
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export const useInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const promptInstall = () => {
    if (!deferredPrompt) {
      return;
    }
    deferredPrompt.prompt();
  };

  // canInstall: 설치 팝업을 띄울 수 있는지 여부
  // promptInstall: 설치 팝업을 띄우는 함수
  return { canInstall: !!deferredPrompt, promptInstall };
};
