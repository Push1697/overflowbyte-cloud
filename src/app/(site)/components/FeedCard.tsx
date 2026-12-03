import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';
import {
  faArrowRight,
  faBoxArchive,
  faBookOpen,
  faCalendar,
  faEnvelopeOpenText,
  faStar,
} from '@fortawesome/free-solid-svg-icons';
import { FEED_LABEL, type FeedItem } from '../lib/latest';

const KIND_ICON = {
  flagship: faStar,
  video: faYoutube,
  guide: faBookOpen,
  archive: faBoxArchive,
  newsletter: faEnvelopeOpenText,
} as const;

/** A homepage card for one article or newsletter issue. `lead` makes it full-width. */
export default function FeedCard({ item, lead = false }: { item: FeedItem; lead?: boolean }) {
  return (
    <article className={`card card-interactive feed-card reveal${lead ? ' is-lead' : ''}`}>
      {/* Decorative duplicate of the title link, so keyboard and screen readers skip it. */}
      <Link className="feed-thumb" href={item.href} tabIndex={-1} aria-hidden="true" data-kind={item.kind}>
        {item.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.cover} alt="" loading={lead ? 'eager' : 'lazy'} decoding="async" />
        ) : (
          <span className="feed-thumb-fallback">
            <FontAwesomeIcon icon={KIND_ICON[item.kind]} />
          </span>
        )}
      </Link>
      <div className="feed-body">
        <div className="cluster" style={{ marginBottom: '0.7rem', ['--cluster-gap' as string]: '0.45rem' }}>
          <span className={`badge ${item.kind === 'newsletter' ? 'badge-ok' : 'badge-accent'} video-badge`}>
            <FontAwesomeIcon icon={KIND_ICON[item.kind]} className="fa-ico" />
            {FEED_LABEL[item.kind]}
          </span>
          {item.date && (
            <span className="meta">
              <FontAwesomeIcon icon={faCalendar} className="fa-ico" />
              {item.date}
            </span>
          )}
        </div>
        <h3 className="feed-title">
          <Link className="title-link" href={item.href}>
            {item.title}
          </Link>
        </h3>
        {item.subtitle && <p className="text-muted feed-subtitle">{item.subtitle}</p>}
        {lead && (
          <div style={{ marginTop: '1.2rem' }}>
            <Link className="btn btn-primary btn-sm" href={item.href}>
              {item.kind === 'newsletter' ? 'Read the issue' : 'Read the article'}
              <FontAwesomeIcon icon={faArrowRight} className="fa-ico" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
