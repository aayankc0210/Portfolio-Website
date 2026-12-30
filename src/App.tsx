import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { RainHintToast } from '@/components/RainHintToast';
import { MatrixRain } from '@/components/ui/matrix-rain';
import { markInitialBootComplete } from '@/lib/bootState';
import { AboutPage } from '@/pages/AboutPage';
import { ExperiencePage } from '@/pages/ExperiencePage';
import { HomePage } from '@/pages/HomePage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';

function RouteLifecycle() {
  const { pathname } = useLocation();

  // Reset scroll to top on every route switch so detail/subpages never open partway down.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  // Mark cold boot complete once the user leaves the initial route or after the opening reveal finishes.
  useEffect(() => {
    const timer = window.setTimeout(markInitialBootComplete, 1200);
    return () => {
      window.clearTimeout(timer);
      markInitialBootComplete();
    };
  }, [pathname]);

  return null;
}

const RAIN_HINT_SEEN_KEY = 'portfolio_rain_hint_seen';
const RAIN_ENABLED_KEY = 'portfolio_rain_enabled';

const NEPAL_RARE_PHRASES = [
  'NAMASTE',
  'NEPAL',
  'KATHMANDU',
  'HIMALAYA',
  'SAGARMATHA',
];

function getTimeBasedPhrases(): Array<string> {
  const hour = new Date().getHours();
  const linuxAndDevPhrases = [
    'I USE ARCH BTW',
    'CACHYOS',
    'GHOSTTY',
    'ALACRITTY',
    'FISH',
    'BASH',
    'NEOVIM',
    'TMUX',
    'HYPRLAND',
    'SYSTEMD',
    'KERNEL',
    'POSIX',
    'SUDO',
    'C++',
    'PYTHON',
    'GIT',
  ];

  if (hour >= 5 && hour < 12) {
    return ['GOOD MORNING', 'HELLO WORLD', 'KATHMANDU', ...linuxAndDevPhrases];
  }
  if (hour >= 12 && hour < 17) {
    return ['GOOD AFTERNOON', 'SHIP IT', 'KATHMANDU', ...linuxAndDevPhrases];
  }
  if (hour >= 17 && hour < 21) {
    return ['GOOD EVENING', 'DEEP WORK', 'KU', ...linuxAndDevPhrases];
  }
  return ['GOOD NIGHT', 'LATE NIGHT', 'TERMINAL', ...linuxAndDevPhrases];
}

function getInitialRainEnabled(): boolean {
  try {
    const saved = window.localStorage.getItem(RAIN_ENABLED_KEY);
    if (saved === 'false') {return false;}
  } catch {
    // Private browsing or blocked storage should fall back to default Matrix mode.
  }
  return true;
}

export function App() {
  const rainWords = useMemo(() => getTimeBasedPhrases(), []);
  const [rainEnabled, setRainEnabled] = useState<boolean>(getInitialRainEnabled);
  const [showRainHint, setShowRainHint] = useState(false);

  // Show the background tip only once on the visitor's very first launch
  useEffect(() => {
    try {
      const alreadySeen = window.localStorage.getItem(RAIN_HINT_SEEN_KEY);
      if (alreadySeen || !rainEnabled) {return;}
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      setShowRainHint(true);
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [rainEnabled]);

  const markHintSeen = () => {
    setShowRainHint(false);
    try {
      window.localStorage.setItem(RAIN_HINT_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleSetRain = (enabled: boolean) => {
    setRainEnabled(enabled);
    markHintSeen();
    try {
      window.localStorage.setItem(RAIN_ENABLED_KEY, String(enabled));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    // HashRouter avoids 404s on direct subpage refreshes when hosted statically on GitHub Pages.
    <HashRouter>
      <RouteLifecycle />
      <div
        className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${
          rainEnabled ? 'bg-[var(--bg-primary)]' : 'draftboard-bg'
        }`}
      >
        {/* Stage 0: Background Matrix Rain starts immediately */}
        {rainEnabled && (
          <div
            className="pointer-events-none fixed inset-0 z-0 opacity-80 motion-reduce:hidden"
            aria-hidden="true"
          >
            <MatrixRain
              transparent
              fixedColor="#52524E"
              headColor="#C6C6C0"
              wordColor="#FFFFFF"
              rareWordColor="#3B82F6"
              rareWordChance={0.24}
              ultraRareWords={NEPAL_RARE_PHRASES}
              ultraRareWordColor="#E11D48"
              ultraRareWordChance={0.08}
              words={rainWords}
              fontSize={15}
              wordFontSize={22}
              wordSpeedFactor={0.35}
              maxActiveWords={2}
              speed={85}
            />
          </div>
        )}

        {/* Stage 1: Outer Architectural Frame fades in after background begins */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[1720px] mx-auto md:border-x-2 border-[var(--border-major)]"
        >
          <Header
            rainEnabled={rainEnabled}
            onSetRain={handleSetRain}
          />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>

        {/* First-Visit Background Toggle Popout */}
        <RainHintToast
          visible={showRainHint}
          onSwitchToGrid={() => handleSetRain(false)}
          onDismiss={markHintSeen}
        />
      </div>
    </HashRouter>
  );
}

export default App;
