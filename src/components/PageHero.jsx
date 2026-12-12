import { Link } from 'react-router-dom';
import HeroBanner from './HeroBanner.jsx';

/**
 * PageHero
 * Forwards all inner-page heroes (About, Services, Projects, 3D View, Process,
 * Insights, Contact, Service Detail) to the upgraded 55/45 <HeroBanner /> with
 * unified frosted glass stat bar overlapping the angled bottom edge.
 */
export default function PageHero({
  breadcrumbs = [],
  eyebrow,
  title,
  accent,
  subtitle,
  image,
  mobileImage,
  imageAlt = '',
  objectPosition = 'right center',
  primaryCta,
  secondaryCta,
  highlights = [],
  showFounderCard = false,
  nextBg = 'ivory'
}) {
  return (
    <HeroBanner
      image={image}
      mobileImage={mobileImage}
      alt={imageAlt}
      objectPosition={objectPosition}
      eyebrow={eyebrow}
      title={title}
      accent={accent}
      subtitle={subtitle}
      breadcrumbs={breadcrumbs}
      height="medium"
      highlights={highlights}
      showFounderCard={showFounderCard}
      nextBg={nextBg}
    >
      {(primaryCta || secondaryCta) && (
        <div className="page-hero-actions">
          {primaryCta && (
            <Link className="btn btn-gold" to={primaryCta.to}>
              {primaryCta.label} <span aria-hidden="true">→</span>
            </Link>
          )}
          {secondaryCta && (
            secondaryCta.href ? (
              <a className="btn b2" href={secondaryCta.href} target="_blank" rel="noopener noreferrer">
                {secondaryCta.label}
              </a>
            ) : (
              <Link className="btn b2" to={secondaryCta.to}>
                {secondaryCta.label}
              </Link>
            )
          )}
        </div>
      )}
    </HeroBanner>
  );
}
