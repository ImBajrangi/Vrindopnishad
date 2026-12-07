import React, { useEffect, useState } from 'react';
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

  useEffect(() => {
    const onSelectGrantha = (event: Event) => {
      const granthaId = (event as CustomEvent<string>).detail;
      if (!granthaId) return;
      setCached((prev) => ({ ...prev, activeScope: 'all', activeGranthaId: granthaId }));
      writeLandingCache({ activeScope: 'all', activeGranthaId: granthaId });
    };
    window.addEventListener('vrinda:select-grantha', onSelectGrantha);
    return () => window.removeEventListener('vrinda:select-grantha', onSelectGrantha);
  }, []);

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
