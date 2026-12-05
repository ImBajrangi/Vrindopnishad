import React, { useState } from 'react';
import {
  AshtayamaSection,
  ConnectSection,
  EcosystemSection,
  FooterSection,
  HeroSection,
  KrishnaGallerySection,
  ScriptureExplorerSection,
  SiteHeader,
} from './components/landing';
import {
  type CachedLandingState,
  readLandingCache,
  writeLandingCache,
} from './lib/landingCache';

export const App: React.FC = () => {
  const [cached, setCached] = useState<CachedLandingState>(() => readLandingCache());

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
        <HeroSection />
        <EcosystemSection />
        <KrishnaGallerySection />
        <AshtayamaSection />
        <ScriptureExplorerSection
          activeScope={cached.activeScope}
          activeGranthaId={cached.activeGranthaId}
          onChangeScope={handleScopeChange}
          onSelectGrantha={handleGranthaSelect}
        />
        <ConnectSection
          subscribedEmail={cached.subscribedEmail}
          onSubscribeSuccess={handleSubscribeSuccess}
        />
      </main>

      <FooterSection />
    </div>
  );
};

export default App;
