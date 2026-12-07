"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { trackCtaClick } from "@/lib/analytics";

/*
 * Homepage hero. Uses the same centred, --paper-2 hero treatment as the
 * service, industry and contact pages (see .detail-hero in globals.css) so
 * every page opens the same way: eyebrow, H1 with one accent phrase, lead,
 * then a primary + secondary button pair.
 */
export function HomeHero() {
  return (
    <header className="detail-hero home-hero" id="top">
      <div className="wrap detail-hero-shell">
        <div className="detail-hero-content reveal in">
          <span className="mono">23Labs</span>
          <h1>
            We solve <span className="em">business problems</span> with technology
          </h1>
          <p className="lead">
            We help businesses automate repetitive tasks, connect their existing systems and build
            custom software that makes everyday operations simpler and more efficient.
          </p>
          <div className="hero-actions">
            <ButtonLink href="/workflow-review" onClick={() => trackCtaClick("home-hero-primary")}>
              Book a workflow review
            </ButtonLink>
            <ButtonLink
              href="/work"
              variant="secondary"
              onClick={() => trackCtaClick("home-hero-secondary")}
            >
              See our work
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
