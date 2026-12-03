import { coverImage, getPost, getPostSlugs, toTime, type Post } from './posts';
import { getNewsletter, getNewsletterSlugs } from './newsletters';

export type FeedKind = 'flagship' | 'video' | 'guide' | 'archive' | 'newsletter';

export type FeedItem = {
  kind: FeedKind;
  href: string;
  title: string;
  subtitle?: string;
  date: string;
  time: number;
  cover: string | null;
  series?: string;
};

export const FEED_LABEL: Record<FeedKind, string> = {
  flagship: 'Flagship deep dive',
  video: 'Video + article',
  guide: 'New guide',
  archive: 'From the archive',
  newsletter: 'Weekly newsletter',
};

function postKind(post: Post): FeedKind {
  if (/^\d{2}-/.test(post.slug)) return 'flagship';
  if (post.frontmatter.video) return 'video';
  if (post.frontmatter.source) return 'archive';
  return 'guide';
}

/**
 * Everything published — articles and newsletter issues — newest first.
 * Items dated in the future (scheduled flagships) stay out until their date,
 * as of the last build.
 */
export function getLatest(limit = 6): FeedItem[] {
  const now = Date.now();

  const posts: FeedItem[] = getPostSlugs()
    .map(getPost)
    .filter((p): p is Post => p !== null)
    .map((p) => ({
      kind: postKind(p),
      href: `/blog/${p.slug}`,
      title: p.frontmatter.title ?? p.slug,
      subtitle: p.frontmatter.subtitle,
      date: p.frontmatter.date ?? '',
      time: toTime(p.frontmatter.date),
      cover: coverImage(p.frontmatter, p.content),
      series: p.frontmatter.series,
    }));

  const issues: FeedItem[] = getNewsletterSlugs()
    .map(getNewsletter)
    .filter((n) => n !== null)
    .map((n) => ({
      kind: 'newsletter' as const,
      href: `/newsletter/${n.slug}`,
      title: n.frontmatter.title ?? n.slug,
      subtitle: n.frontmatter.subtitle,
      date: n.frontmatter.date ?? '',
      time: toTime(n.frontmatter.date),
      cover: coverImage(n.frontmatter, n.content),
      series: n.frontmatter.series,
    }));

  return [...posts, ...issues]
    .filter((item) => item.time > 0 && item.time <= now)
    .sort((a, b) => b.time - a.time)
    .slice(0, limit);
}

/** Hand-picked best articles for the homepage, in display order. */
export const TOP_SLUGS = [
  '02-your-code-is-clean-attackers-still-got-a-shell',
  '03-port-443-is-open-in-security-group-why-timeout',
  'kubernetes-control-plane-what-kubectl-apply-really-does',
  'tls-handshake-missing-intermediate-certificate',
  'yaml-journey-from-first-key-to-kubernetes',
  '12-rhel10-storage-selinux-lab',
];

export function getTopPosts(): Post[] {
  return TOP_SLUGS.map(getPost).filter((p): p is Post => p !== null);
}
