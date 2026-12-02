import Image from "next/image";

import { SwipeList } from "@/components/site/swipe-list";
import { ArrowText } from "@/components/site/text-link";
import type { ArticleCard } from "@/lib/content/types";
import { formatDate } from "@/lib/format";
import { articleShot } from "@/lib/imagery";

/**
 * An article on a card. It shares the grinder card's frame and foot, so the knowledge base
 * reads as part of the same site. The whole card is one link.
 */
export function ArticleCardView({ post, preload = false }: { post: ArticleCard; preload?: boolean }) {
  const sample = articleShot(post.slug);
  const imageUrl = post.imageUrl || sample?.src || null;
  const date = post.publishedAt ? formatDate(post.publishedAt) : "";
  const accessible = [post.title, post.topicTitle, date, "Read article"].filter(Boolean).join(", ");
  return (
    <a className="machine-card" href={`/knowledge/${post.slug}`} aria-label={accessible}>
      <div className="machine-plinth machine-plinth-wide">
        {imageUrl ? (
          <div className="machine-shot machine-shot-cover">
            <Image
              src={imageUrl}
              alt=""
              fill
              preload={preload}
              sizes="(min-width: 1024px) 24rem, (min-width: 640px) 46vw, 84vw"
              className="object-cover"
            />
          </div>
        ) : (
          <p className="type-eyebrow text-grey">Photography to follow</p>
        )}
      </div>
      <div className="machine-foot">
        {/* Topic alone. With the date beside it the label wrapped, which pushed the titles out of line. */}
        <p className="type-eyebrow text-grey">{post.topicTitle}</p>
        <h3 className="machine-name">{post.title}</h3>
        {post.excerpt ? <p className="type-body line-clamp-2 text-grey">{post.excerpt}</p> : null}
        {/* The same foot as a grinder card: a figure on the left, the way in on the right. */}
        <div className="machine-end">
          {date ? (
            <dl className="machine-specs">
              <div>
                <dt>Published</dt>
                <dd className="type-mono">{date}</dd>
              </div>
            </dl>
          ) : (
            <p className="machine-specs" />
          )}
          <p className="machine-go">
            <ArrowText>Read article</ArrowText>
          </p>
        </div>
      </div>
    </a>
  );
}

export function ArticleGrid({
  posts,
  preloadFirst = false,
  columns = 3,
  swipe = false,
}: {
  posts: ArticleCard[];
  preloadFirst?: boolean;
  /** Columns on a wide screen. */
  columns?: 3 | 4;
  /** On a phone, a row to swipe instead of a stack. */
  swipe?: boolean;
}) {
  const className = `machine-grid${columns === 4 ? " machine-grid-4" : ""}${swipe ? " machine-grid-swipe" : ""}`;
  const items = posts.map((post, index) => (
    <li key={post.slug}>
      <ArticleCardView post={post} preload={preloadFirst && index === 0} />
    </li>
  ));
  if (swipe) {
    return (
      <SwipeList className={className} label="Articles">
        {items}
      </SwipeList>
    );
  }
  return <ul className={className}>{items}</ul>;
}
