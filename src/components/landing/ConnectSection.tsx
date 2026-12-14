import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { MotionRoll, triggerM3Ripple } from './MotionPrimitives';

interface ConnectSectionProps {
  subscribedEmail: string | null;
  onSubscribeSuccess: (email: string) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function submitSubscriptionStub(_email: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600));
}

export const ConnectSection: React.FC<ConnectSectionProps> = ({
  subscribedEmail,
  onSubscribeSuccess,
}) => {
  const [email, setEmail] = useState(subscribedEmail ?? '');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setIsSending(true);
    try {
      await submitSubscriptionStub(trimmed);
      onSubscribeSuccess(trimmed);
    } catch {
      setError('Unable to subscribe right now. Please try again shortly.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="connect" className="band band--obsidian" aria-labelledby="connect-heading">
      <div className="container dispatch-grid">
        <div className="dispatch-copy">
          <span className="kicker kicker--on-dark">{SITE_CONTENT.connect.eyebrow}</span>
          <h2 id="connect-heading" className="section-heading section-heading--on-dark">
            {SITE_CONTENT.connect.heading}
          </h2>
          <p className="section-lead section-lead--on-dark">{SITE_CONTENT.connect.description}</p>

          <div className="dispatch-channels">
            <a
              href={SITE_CONTENT.connect.whatsappChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--paper"
              onPointerDown={triggerM3Ripple}
            >
              <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
              <span>WhatsApp Channel</span>
            </a>
            <a
              href={SITE_CONTENT.connect.darshanGroupUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline-dark"
              onPointerDown={triggerM3Ripple}
            >
              <span>Daily Darshan Group</span>
            </a>
          </div>
        </div>

        <form className="dispatch-form" onSubmit={handleSubmit} noValidate>
          <span className="dispatch-form__label">Community Email Dispatch</span>
          <label htmlFor="connect-email" className="sr-only">
            Email address
          </label>
          <div className="dispatch-input-row">
            <input
              id="connect-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="connect@vrindopnishad.in"
              autoComplete="email"
              aria-invalid={Boolean(error)}
              className="dispatch-input"
            />
            <button
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
              className="btn btn--paper"
              onPointerDown={triggerM3Ripple}
            >
              {isSending && <span className="btn-spinner btn-spinner--dark" aria-hidden="true" />}
              <MotionRoll valueKey={isSending ? 'sending' : 'idle'} direction={1}>
                <span>{isSending ? 'Joining…' : 'Subscribe'}</span>
              </MotionRoll>
              {!isSending && <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />}
            </button>
          </div>

          {error && (
            <p className="dispatch-msg dispatch-msg--err" role="alert">
              {error}
            </p>
          )}
          {!error && subscribedEmail && (
            <p className="dispatch-msg dispatch-msg--ok" role="status">
              <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
              <span>Subscribed ({subscribedEmail}) for Braj Grantha &amp; Utsav updates.</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
