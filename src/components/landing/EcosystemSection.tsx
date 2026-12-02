import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { ImageSlot } from './ImageSlot';

export const EcosystemSection: React.FC = () => {
  return (
    <section id="ecosystem" className="band band--stone" aria-labelledby="ecosystem-heading">
      <div className="container">
        <div className="section-intro">
          <div>
            <span className="kicker">{SITE_CONTENT.ecosystem.eyebrow}</span>
            <h2 id="ecosystem-heading" className="section-heading">
              {SITE_CONTENT.ecosystem.heading}
            </h2>
          </div>
        </div>

        <div className="directory-grid">
          {SITE_CONTENT.ecosystem.projects.map((project, idx) => {
            const isInternal = project.href.startsWith('#');
            return (
              <a
                key={project.id}
                href={project.href}
                target={isInternal ? undefined : '_blank'}
                rel={isInternal ? undefined : 'noreferrer'}
                className="directory-cell"
              >
                <div className="directory-cell__thumb">
                  <ImageSlot slot={project.image} variant="neutral" />
                </div>

                <div className="directory-cell__content">
                  <div className="directory-cell__head">
                    <span className="meta-label">{project.category}</span>
                    <div className="directory-cell__num">
                      {project.badge ? (
                        <span className="flagship-tag">{project.badge}</span>
                      ) : (
                        <span>0{idx + 1}</span>
                      )}
                      <ArrowUpRight size={16} strokeWidth={1.8} className="directory-cell__arrow" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="directory-cell__body">
                    <p className="directory-cell__hi font-sacred" lang="hi">
                      {project.hindiName}
                    </p>
                    <h3 className="directory-cell__title">{project.name}</h3>
                    <p className="directory-cell__desc">{project.description}</p>
                  </div>

                  <div className="directory-cell__foot">
                    <span className="directory-cell__domain">{project.domain}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
