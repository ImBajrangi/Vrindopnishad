import React, { useState } from 'react';
import {
  AshtayamaSection,
  ConnectSection,
  EcosystemSection,
  FooterSection,
  HeroSection,
  KrishnaGallerySection,
  NaadAudioDock,
  ScriptureExplorerSection,
  SiteHeader,
} from './components/landing';
import {
  type CachedLandingState,
  readLandingCache,
  writeLandingCache,
} from './lib/landingCache';
import { useNaadPlayer } from './lib/useNaadPlayer';

export const App: React.FC = () => {
  const [cached, setCached] = useState<CachedLandingState>(() => readLandingCache());
  const naad = useNaadPlayer();

  const handleScopeChange = (activeScope: CachedLandingState['activeScope']) => {
    setCached((prev) => ({ ...prev, activeScope }));
    writeLandingCache({ activeScope });
  };

  const handleGranthaSelect = (activeGranthaId: string) => {
    setCached((prev) => ({ ...prev, activeGranthaId }));
    writeLandingCache({ activeGranthaId });
  };

  const handleSubscribeSuccess = (subscribedEmail: string) => {
    setCached((prev) => ({ ...prev, subscribedEmail }));
    writeLandingCache({ subscribedEmail });
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content">
        <HeroSection
          onListenPrahar={naad.playPrahar}
          activeListeningPrahar={naad.dockVisible ? naad.activeTrack.prahar : null}
        />
        <EcosystemSection />
        <KrishnaGallerySection />
        <AshtayamaSection
          onListenPrahar={naad.playPrahar}
          activeListeningPrahar={naad.dockVisible ? naad.activeTrack.prahar : null}
        />
        <ScriptureExplorerSection
          activeScope={cached.activeScope}
          activeGranthaId={cached.activeGranthaId}
          onChangeScope={handleScopeChange}
          onSelectGrantha={handleGranthaSelect}
          naad={naad}
        />
        <ConnectSection
          subscribedEmail={cached.subscribedEmail}
          onSubscribeSuccess={handleSubscribeSuccess}
        />
      </main>

      <FooterSection />
      <NaadAudioDock naad={naad} />
    </div>
  );
};

export default App;
