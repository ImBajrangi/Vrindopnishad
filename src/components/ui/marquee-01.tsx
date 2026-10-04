import React from "react";
import { Star, CheckCircle2, Sparkles } from "lucide-react";
import "./testimonials.css";

const reviews = [
  {
    id: "r1",
    name: "Radhika Sharma",
    username: "@radhika_sadhika",
    role: "Spiritual Practitioner",
    location: "Vrindavan Dham",
    tag: "Nitya Niyam",
    tagColor: "#f59e0b",
    experience: "432Hz Gita Dhyanam",
    highlight: "Daily Sadhana Transformed",
    body: "Daily nitya niyam recitations and authentic manuscript access transformed my daily spiritual practice completely.",
    profile: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    id: "r2",
    name: "Dr. Arjun Verma",
    username: "@arjun_vedic",
    role: "Vedic Researcher",
    location: "Varanasi",
    tag: "Manuscript Archive",
    tagColor: "#0284c7",
    experience: "108 Upanishads Library",
    highlight: "Scholarly Precision",
    body: "Seamless UI coupled with instant access to authentic saint discourses and PDF archives. Truly exceptional experience!",
    profile: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    id: "r3",
    name: "Priya Patel",
    username: "@priya_yatri",
    role: "Braj Parikrama Yatri",
    location: "Ahmedabad",
    tag: "Satvic Living",
    tagColor: "#059669",
    experience: "Govardhan Yatra Guide",
    highlight: "Divine Pilgrimage",
    body: "Foody Vrinda sattvic meal delivery during Braj Parikrama was pure bliss. Hygienic, timely, and spiritually uplifting.",
    profile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    id: "r4",
    name: "Swami Prakashananda",
    username: "@prakashananda",
    role: "Sanskrit Custodian",
    location: "Haridwar",
    tag: "Agama Path",
    tagColor: "#7c3aed",
    experience: "Devanagari Chants",
    highlight: "Scriptural Reverence",
    body: "Vrindopnishad digitizes rare sacred manuscripts with remarkable scholarly reverence and high audio clarity.",
    profile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    id: "r5",
    name: "Acharya Devvrat",
    username: "@devvrat_mathura",
    role: "Literature Archivist",
    location: "Mathura",
    tag: "Heritage Art",
    tagColor: "#c026d3",
    experience: "Chitra Vrinda 4K Gallery",
    highlight: "Cultural Treasure",
    body: "Preserving rare Braj literature and high-resolution manuscript archives is a priceless blessing for future generations.",
    profile: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    id: "r6",
    name: "Govind Das",
    username: "@govind_kirtan",
    role: "Classical Kirtankar",
    location: "Nabadwip Dham",
    tag: "Sacred Audio",
    tagColor: "#ea580c",
    experience: "Temple Bells & Flute",
    highlight: "Sublime Acoustics",
    body: "The audio player interface for saint discourses and classical kirtan is fast, elegant, peaceful, and sublime.",
    profile: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
];

const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2));
const secondRow = reviews.slice(Math.ceil(reviews.length / 2));

interface ReviewCardProps {
  name: string;
  username: string;
  role?: string;
  location?: string;
  tag?: string;
  tagColor?: string;
  experience?: string;
  highlight?: string;
  body: string;
  profile: string;
  rating?: number;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  profile,
  name,
  role,
  location,
  tag,
  tagColor = '#f59e0b',
  experience,
  highlight,
  body,
  rating = 5,
}) => {
  return (
    <div
      className="v-marquee-card creative-testimonial-card"
      style={{
        '--card-accent-color': tagColor,
      } as React.CSSProperties}
    >
      {/* Subtle Background Watermark */}
      <div className="card-om-watermark">ॐ</div>

      {/* Top Meta Bar */}
      <div className="card-top-meta">
        {tag && (
          <span
            className="card-category-pill"
            style={{
              color: tagColor,
              backgroundColor: `${tagColor}12`,
              borderColor: `${tagColor}30`,
            }}
          >
            <Sparkles size={11} /> {tag}
          </span>
        )}

        <div className="card-rating-chip">
          <div className="star-icons-row">
            {Array.from({ length: rating }).map((_, idx) => (
              <Star key={idx} size={12} fill="#f59e0b" color="#f59e0b" />
            ))}
          </div>
          <span className="rating-score">5.0</span>
        </div>
      </div>

      {/* Quote & Highlight */}
      <div className="card-quote-section">
        {highlight && <h4 className="card-highlight-title">{highlight}</h4>}
        <p className="card-body-text">“{body}”</p>
      </div>

      {/* Platform Activity Pill */}
      {experience && (
        <div className="card-experience-pill">
          <span className="exp-dot" style={{ backgroundColor: tagColor }} />
          <span className="exp-text">{experience}</span>
        </div>
      )}

      {/* Author Profile Footer */}
      <div className="card-author-footer">
        <div className="avatar-wrapper">
          <img
            className="author-avatar"
            alt={name}
            src={profile}
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f59e0b&color=fff`;
            }}
          />
          <span className="avatar-ring" style={{ borderColor: tagColor }} />
        </div>

        <div className="author-info">
          <div className="author-name-row">
            <span className="author-name">{name}</span>
            <CheckCircle2 size={13} className="verified-icon" />
          </div>
          <span className="author-role">
            {role} {location ? `• ${location}` : ''}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function TestimonialMarqueeDemo() {
  return (
    <section className="v-testimonial-section">
      {/* Creative Section Header */}
      <div className="v-testimonial-header">
        <div className="v-testimonial-eyebrow">
          <Sparkles size={13} className="text-amber-500" />
          <span>COMMUNITY ECHOES</span>
        </div>
        <h2 className="v-testimonial-title">Loved by Spiritual Seekers Worldwide</h2>
        <p className="v-testimonial-desc">
          Hear from scholars, devotees, and seekers experiencing timeless wisdom through Vrindopnishad.
        </p>
      </div>

      {/* Marquee Rows Container */}
      <div className="v-marquee-wrapper">
        {/* Row 1 - Left to Right */}
        <div className="v-marquee-row">
          <div className="v-infinite-track-horizontal track-row-1">
            {[...firstRow, ...firstRow, ...firstRow, ...firstRow].map((review, i) => (
              <ReviewCard key={`row1-${review.id}-${i}`} {...review} />
            ))}
          </div>
        </div>

        {/* Row 2 - Right to Left */}
        <div className="v-marquee-row">
          <div className="v-infinite-track-horizontal track-row-2">
            {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map((review, i) => (
              <ReviewCard key={`row2-${review.id}-${i}`} {...review} />
            ))}
          </div>
        </div>

        {/* Side Gradient Fade Overlays */}
        <div className="v-marquee-fade-left" />
        <div className="v-marquee-fade-right" />
      </div>
    </section>
  );
}

export { TestimonialMarqueeDemo as TestimonialMarquee };
