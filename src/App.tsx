import { useEffect, useMemo, useRef, useState } from 'react';
import { OverallSummaryPage } from './components/OverallSummaryPage';
import { ProphecyReadingPage } from './components/ProphecyReadingPage';
import { RitualHomePage } from './components/RitualHomePage';
import {
  drawRandomCard,
  MAX_CARDS_IN_READING,
  synthesizeCardReading,
  synthesizeOverallSummary,
} from './data/tarotDeck';
import { UI_TRANSLATIONS, type Language } from './i18n/translations';
import type { AppScreen, TarotCard } from './types/tarot';
import { phahungChant } from './utils/phahungChant';
import { playSacredBell } from './utils/sacredChime';

const LANG_STORAGE_KEY = 'tarot_app_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'th';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (saved === 'th' || saved === 'en' || saved === 'zh') {
    return saved;
  }
  return 'th';
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('ritual');
  const [drawnCards, setDrawnCards] = useState<TarotCard[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
      document.title = UI_TRANSLATIONS[lang].pageTitleHome;
    }
  }, [lang]);

  // Auto-start Phahung backup sound every time the app starts or refreshes,
  // with an instant unlock fallback if the browser restricts unmuted autoplay.
  useEffect(() => {
    let active = true;

    const cleanupListeners = () => {
      window.removeEventListener('click', tryStartChant);
      window.removeEventListener('keydown', tryStartChant);
    };

    const tryStartChant = () => {
      if (!active || !soundEnabledRef.current) {
        cleanupListeners();
        return;
      }
      if (phahungChant.isRunning()) {
        cleanupListeners();
        return;
      }
      void phahungChant.start().then((started) => {
        if (started) {
          cleanupListeners();
        }
      });
    };

    window.addEventListener('click', tryStartChant);
    window.addEventListener('keydown', tryStartChant);

    void phahungChant.start().then((started) => {
      if (started && active) {
        cleanupListeners();
      }
    });

    return () => {
      active = false;
      cleanupListeners();
      phahungChant.stop();
    };
  }, []);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEnabledRef.current = next;
      if (next) {
        phahungChant.start();
      } else {
        phahungChant.stop();
      }
      return next;
    });
  };

  const handleStartReading = () => {
    const firstCard = drawRandomCard([]);
    if (!firstCard) return;

    if (soundEnabled) {
      if (!phahungChant.isRunning()) {
        phahungChant.start();
      }
      playSacredBell('start');
    }

    setDrawnCards([firstCard]);
    setActiveIndex(0);
    setScreen('reading');
  };

  const handleDrawNext = () => {
    if (drawnCards.length >= MAX_CARDS_IN_READING) return;

    const excludedIds = drawnCards.map((c) => c.id);
    const nextCard = drawRandomCard(excludedIds);
    if (!nextCard) return;

    const updatedCards = [...drawnCards, nextCard];
    if (soundEnabled) {
      if (!phahungChant.isRunning()) {
        phahungChant.start();
      }
      playSacredBell(updatedCards.length === MAX_CARDS_IN_READING ? 'complete' : 'draw');
    }

    setDrawnCards(updatedCards);
    setActiveIndex(updatedCards.length - 1);
  };

  const handleRequestExit = () => {
    if (drawnCards.length === 0) {
      setScreen('ritual');
      return;
    }
    setScreen('summary');
  };

  const handleCloseSummary = () => {
    setScreen('ritual');
    setDrawnCards([]);
    setActiveIndex(0);
  };

  const handleBackToReading = () => {
    setScreen('reading');
  };

  const activeReading = useMemo(() => {
    if (drawnCards.length === 0 || activeIndex < 0 || activeIndex >= drawnCards.length) {
      return null;
    }
    return synthesizeCardReading(drawnCards, activeIndex, lang);
  }, [drawnCards, activeIndex, lang]);

  const overallSummary = useMemo(() => {
    if (drawnCards.length === 0) return null;
    return synthesizeOverallSummary(drawnCards, lang);
  }, [drawnCards, lang]);

  if (screen === 'summary' && overallSummary) {
    return (
      <OverallSummaryPage
        summary={overallSummary}
        lang={lang}
        onChangeLanguage={setLang}
        onCloseSummary={handleCloseSummary}
        onBackToReading={handleBackToReading}
      />
    );
  }

  if (screen === 'reading' && activeReading) {
    return (
      <ProphecyReadingPage
        drawnCards={drawnCards}
        activeIndex={activeIndex}
        reading={activeReading}
        lang={lang}
        onChangeLanguage={setLang}
        onSelectIndex={setActiveIndex}
        onDrawNext={handleDrawNext}
        onExit={handleRequestExit}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />
    );
  }

  return (
    <RitualHomePage
      lang={lang}
      onChangeLanguage={setLang}
      onStartReading={handleStartReading}
      soundEnabled={soundEnabled}
      onToggleSound={handleToggleSound}
    />
  );
}
