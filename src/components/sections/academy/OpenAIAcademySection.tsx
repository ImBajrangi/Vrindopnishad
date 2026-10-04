import React, { useState, useEffect } from 'react';
import {
  Clock,
  LayoutGrid,
  Settings,
  Code2,
  Sparkles,
  BookOpen,
  Utensils,
  FileText,
  Compass,
  Headphones,
} from 'lucide-react';
import { OpenAISubNav, SubNavTabType } from '../../navigation';
import './OpenAIAcademySection.css';
import TestimonialMarquee from '../../ui/marquee-01';

interface OpenAIAcademySectionProps {
  lang?: 'english' | 'hindi';
  onNavigateAuth?: () => void;
}

export const OpenAIAcademySection: React.FC<OpenAIAcademySectionProps> = ({
  lang = 'english',
  onNavigateAuth
}) => {
  const [activeTab, setActiveTab] = useState<SubNavTabType>('get-started');
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const carouselImages = [
    {
      src: '/images/home-pics/img_rv04.webp',
      title: lang === 'hindi' ? 'श्री धाम वृंदावन' : 'Shri Dham Vrindavan',
      addr: lang === 'hindi' ? 'श्री राधा दामोदर एवं बांके बिहारी' : 'Shri Radha Damodar & Bankey Bihari Ji',
      schedule: lang === 'hindi' ? 'ब्रह्म मुहूर्त: 04:24 AM\nसंध्या आरती: 06:45 PM' : 'Brahma Muhurta: 04:24 AM\nSandhya Aarti: 06:45 PM'
    },
    {
      src: '/images/home-pics/img_rv05.webp',
      title: lang === 'hindi' ? 'ब्रज यात्रा एवं पावन सरोवर' : 'Braj Dham & Sacred Lakes',
      addr: lang === 'hindi' ? 'राधा कुण्ड, श्याम कुण्ड एवं गोवर्धन' : 'Radha Kund & Govardhan Hill',
      schedule: lang === 'hindi' ? 'नित्य दर्शन: 24x7\nदीपदान: 06:30 PM' : 'Daily Darshan: Open 24/7\nSandhya Deepdan: 06:30 PM'
    },
    {
      src: '/images/home-pics/img_sn01.webp',
      title: lang === 'hindi' ? 'नित्य स्तोत्र पाठ एवं श्लोक संग्रह' : 'Stotra Path & Manuscript Archive',
      addr: lang === 'hindi' ? 'श्रीमद्भगवद्गीता एवं वृंदोपनिषद' : 'Srimad Bhagavad Gita & Upanishad',
      schedule: lang === 'hindi' ? 'प्रातः पाठ: 05:00 AM\nसायं पाठ: 07:00 PM' : 'Morning Path: 05:00 AM\nEvening Path: 07:00 PM'
    }
  ];

  // Auto-slide carousel images every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % carouselImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  // Scroll position listener for dynamic active section updates
  useEffect(() => {
    const handleScroll = () => {
      const getStartedEl = document.getElementById('get-started-section');
      const goFurtherEl = document.getElementById('go-further-section');

      if (!getStartedEl || !goFurtherEl) return;

      const scrollPos = window.scrollY + 220;
      const getStartedTop = getStartedEl.getBoundingClientRect().top + window.pageYOffset;
      const goFurtherTop = goFurtherEl.getBoundingClientRect().top + window.pageYOffset;

      if (scrollPos >= goFurtherTop - 60) {
        setActiveTab('go-further');
      } else if (scrollPos >= getStartedTop - 120) {
        setActiveTab('get-started');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  return (
    <div id="openai-academy-wrapper" className="openai-academy-container font-sans">
      {/* Sticky Pill Sub-Nav Bar (Dynamically Pinned on top during scrolling) */}
      <OpenAISubNav
        lang={lang}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
      />

      {/* SECTION 1: GET STARTED - RIVIAN-GRADE DUAL SHOWCASE LAYOUT */}
      <section
        id="get-started-section"
        className={`openai-section ${activeTab === 'get-started' ? 'is-active-section' : 'is-inactive-section'}`}
      >
        <div className="openai-section-header">
          <div className="openai-section-badge-wrapper">
            <span className="section-pill-tag">01</span>
            <h2 className="openai-section-title">
              {lang === 'hindi' ? 'दैनिक नित्य नियम एवं दर्शन' : 'Daily Nitya Niyam & Darshan'}
            </h2>
          </div>
          <p className="openai-section-subtitle">
            {lang === 'hindi'
              ? 'प्रामाणिक स्तोत्र पाठ, ब्रह्म मुहूर्त पंचांग एवं ब्रज दर्शन के साथ अपनी दैनिक साधना आरंभ करें।'
              : 'Establish your daily spiritual discipline with authentic Stotra path, Brahma Muhurta Panchang, and Braj Dham Nitya Darshan.'}
          </p>
        </div>

        {/* Rivian-Grade 2-Column Showcase Cards Grid */}
        <div className="rivian-showcase-grid">
          {/* LEFT CARD: Interactive Media Carousel & Details (Rivian Card 1) */}
          <div className="rivian-card rivian-card-light">
            <div className="rivian-media-wrapper">
              <img
                src={carouselImages[carouselIdx].src}
                alt={carouselImages[carouselIdx].title}
                className="rivian-media-img"
              />
              {/* Floating Pill Carousel Dots Overlay */}
              <div className="rivian-carousel-dots-pill">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCarouselIdx(idx)}
                    className={`rivian-dot ${idx === carouselIdx ? 'active' : ''}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Card Body */}
            <div className="rivian-card-body">
              <h3 className="rivian-card-title">{carouselImages[carouselIdx].title}</h3>

              <div className="rivian-info-grid">
                <div className="rivian-info-col">
                  <span className="rivian-info-label">
                    {lang === 'hindi' ? 'पावन स्थान / नित्य नियम' : 'Sacred Seat & Niyam'}
                  </span>
                  <span className="rivian-info-val">{carouselImages[carouselIdx].addr}</span>
                </div>
                <div className="rivian-info-col">
                  <span className="rivian-info-label">
                    {lang === 'hindi' ? 'दैनिक समय सारिणी' : 'Daily Timings'}
                  </span>
                  <span className="rivian-info-val rivian-whitespace-pre">
                    {carouselImages[carouselIdx].schedule}
                  </span>
                </div>
              </div>

              <div className="rivian-action-row">
                <a
                  href="https://path.vrindopnishad.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rivian-btn-black-pill"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {lang === 'hindi' ? 'नियम देखें' : 'Explore Sadhna'}
                </a>
                <a href="https://to.vrindopnishad.in/" target="_blank" rel="noopener noreferrer" className="rivian-text-link">
                  {lang === 'hindi' ? 'सभी स्थान देखें →' : 'See all sacred spots →'}
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CARD: Obsidian Dark Subscription Card (Rivian Card 2) */}
          <div className="rivian-card rivian-card-dark">
            <h3 className="rivian-dark-title">
              {lang === 'hindi' ? 'वृंदोपनिषद के साथ जुड़े रहें' : 'Keep up with Vrindopnishad'}
            </h3>

            <form onSubmit={handleFormSubmit} className="rivian-dark-form">
              <div className="rivian-form-row-2col">
                <div className="rivian-input-group">
                  <input
                    type="text"
                    placeholder={lang === 'hindi' ? 'प्रथम नाम' : 'First name'}
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                    className="rivian-dark-input"
                  />
                </div>
                <div className="rivian-input-group">
                  <input
                    type="text"
                    placeholder={lang === 'hindi' ? 'अंतिम नाम' : 'Last name'}
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                    className="rivian-dark-input"
                  />
                </div>
              </div>

              <div className="rivian-input-group">
                <input
                  type="email"
                  placeholder={lang === 'hindi' ? 'ईमेल पता' : 'Email address'}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="rivian-dark-input"
                />
              </div>

              <div className="rivian-input-group">
                <input
                  type="tel"
                  placeholder={lang === 'hindi' ? 'फ़ोन नंबर (वैकल्पिक)' : 'Phone number (optional)'}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="rivian-dark-input"
                />
              </div>

              <p className="rivian-disclaimer">
                {lang === 'hindi'
                  ? 'साधना एवं सत्संग से संबंधित प्रामाणिक वैदिक संदेश प्राप्त करने की सहमति दें।'
                  : 'By registering you agree to receive authentic satsang notifications, Stotra updates, and sacred insights from Vrindopnishad.'}
              </p>

              <button
                type="submit"
                className="rivian-submit-btn"
              >
                {isSubscribed
                  ? (lang === 'hindi' ? 'पंजीकृत हो गया ✓' : 'Subscribed ✓')
                  : (lang === 'hindi' ? 'सत्संग से जुड़ें' : 'Join the Satsang')}
              </button>
            </form>
          </div>
        </div>

        {/* FULL-WIDTH CINEMATIC HERO BANNER CARD (Rivian Banner 2) */}
        <div className="rivian-cinematic-banner">
          <img
            src="/images/home-pics/img_sn01.webp"
            alt="Vrindopnishad Sacred Journey"
            className="rivian-banner-bg"
          />
          <div className="rivian-banner-overlay" />
          <div className="rivian-banner-content">
            <h2 className="rivian-banner-headline">
              {lang === 'hindi' ? 'अपनी पावन साधना यात्रा आरंभ करें' : 'Begin your sacred journey'}
            </h2>
            <a
              href="https://path.vrindopnishad.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="rivian-btn-white-pill rivian-banner-cta"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {lang === 'hindi' ? 'साधना नियम से जुड़ें' : 'Explore All Scriptures'}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: GO FURTHER WITH SACRED SCRIPTURES */}
      <section
        id="go-further-section"
        className={`openai-section ${activeTab === 'go-further' ? 'is-active-section' : 'is-inactive-section'}`}
      >
        <div className="openai-section-header">
          <div className="openai-section-badge-wrapper">
            <span className="section-pill-tag">02</span>
            <h2 className="openai-section-title">
              {lang === 'hindi' ? 'गहन आध्यात्मिक अध्ययन' : 'Sacred Scriptures & Architecture'}
            </h2>
          </div>
          <p className="openai-section-subtitle">
            {lang === 'hindi'
              ? 'उपनिषद, श्रीमद्भगवद्गीता एवं वैदिक पांडुलिपियों के डिजिटल आर्काइव में गहराई से उतरें।'
              : 'Delve deeper into authentic scriptural commentary, digital manuscript archives, and sacred technology.'}
          </p>
        </div>

        <div className="openai-cards-grid-2col">
          {/* Card 1: 432Hz Gita Dhyanam */}
          <div className="openai-split-bar bar-theme-mint">
            <div className="openai-bar-image-wrap">
              <img
                src="/images/home-pics/img_sn01.webp"
                alt="432Hz Gita Dhyanam"
                className="openai-bar-img"
              />
              <div className="openai-bar-img-overlay" />
              <span className="openai-bar-badge">432Hz ACOUSTICS</span>
            </div>
            <div className="openai-bar-info">
              <div>
                <h3 className="academy-bento-title">
                  {lang === 'hindi' ? 'श्रीमद्भगवद्गीता 432Hz ध्यान' : '432Hz Harmonic Gita Chanting'}
                </h3>
                <p className="openai-bar-desc">
                  {lang === 'hindi'
                    ? 'प्राकृतिक 432Hz आवृत्ति में ध्यानमग्न श्लोक पाठ, जो चित्त को शांत और एकाग्र करता है।'
                    : 'Immersive Sanskrit recitation tuned to natural cosmic frequencies for deeper meditative retention.'}
                </p>
                <div className="openai-bar-features">
                  <span className="openai-feature-pill">✦ Synchronized Devanagari</span>
                  <span className="openai-feature-pill">✦ 432Hz Soundstage</span>
                  <span className="openai-feature-pill">✦ Offline Audio</span>
                </div>
              </div>
              <a
                href="https://path.vrindopnishad.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="openai-bar-cta"
                style={{ textDecoration: 'none' }}
              >
                <span>{lang === 'hindi' ? 'ऑडियो सुनें' : 'Listen Stotra'}</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Card 2: 108 Upanishads & Manuscripts */}
          <div className="openai-split-bar bar-theme-cyan">
            <div className="openai-bar-image-wrap">
              <img
                src="/images/home-pics/img_rv04.webp"
                alt="108 Upanishads Canonical Archive"
                className="openai-bar-img"
              />
              <div className="openai-bar-img-overlay" />
              <span className="openai-bar-badge">MANUSCRIPT ARCHIVE</span>
            </div>
            <div className="openai-bar-info">
              <div>
                <h3 className="academy-bento-title">
                  {lang === 'hindi' ? '108 उपनिषद डिजिटल ग्रन्थागार' : '108 Upanishads Canonical Archive'}
                </h3>
                <p className="openai-bar-desc">
                  {lang === 'hindi'
                    ? 'ईश, केन, कठ, मुण्डक सहित मुख्य उपनिषदों के मूल श्लोक, पदच्छेद एवं अन्वय अर्थ।'
                    : 'Word-by-word Sanskrit breakdown, Shankaracharya Bhashya, and high-fidelity Devanagari typography.'}
                </p>
                <div className="openai-bar-features">
                  <span className="openai-feature-pill">✦ 108 Canonical Upanishads</span>
                  <span className="openai-feature-pill">✦ Sanskrit Lemma Search</span>
                  <span className="openai-feature-pill">✦ Palm-Leaf Preservation</span>
                </div>
              </div>
              <a
                href="https://path.vrindopnishad.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="openai-bar-cta"
                style={{ textDecoration: 'none' }}
              >
                <span>{lang === 'hindi' ? 'ग्रन्थ पढ़ें' : 'Read Archive'}</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONSOLIDATED TESTIMONIALS SECTION */}
      <div className="mt-8 border-t border-white/10 pt-6">
        <TestimonialMarquee />
      </div>
    </div>
  );
};

export default OpenAIAcademySection;
