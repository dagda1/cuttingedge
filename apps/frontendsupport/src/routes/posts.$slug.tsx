import 'katex/dist/katex.min.css';

import { Image } from '@unpic/react';
import cs from 'classnames';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import readingTime from 'reading-time/lib/reading-time';

import * as styles from '~/components/Posts/Article.css';
import { PostDate, Tags } from '~/components/Posts/PostMeta';
import { prose } from '~/components/Posts/Prose.css';
import { ReadingProgress } from '~/components/Posts/ReadingProgress';
import { usePostsList } from '~/components/Posts/usePostsList';
import { label } from '~/design/text.css';

import NotFound from './not-found';

type PostData = {
  frontmatter: {
    meta?: {
      title: string;
      date?: string;
      tags?: string[];
      image?: string;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  };
  html: string;
};

function minutesToRead(html: string): number {
  return Math.max(1, Math.ceil(readingTime(html.replace(/<[^<>]*>/g, ' ')).minutes));
}

export default function PostRoute(): JSX.Element | null {
  const { slug } = useParams<{ slug: string }>();
  const [postData, setPostData] = useState<PostData | null>(null);
  const [missing, setMissing] = useState(false);
  const posts = usePostsList();

  useEffect(() => {
    if (slug) {
      fetch(`/posts/${slug}.json`)
        .then((res) => res.json())
        .then((data) => setPostData(data))
        .catch((error: unknown) => {
          console.error(`posts: could not load "${slug}"`, error);
          setMissing(true);
        });
    }
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [postData]);

  if (missing) {
    return <NotFound />;
  }

  if (!postData) {
    return null;
  }

  const meta = postData.frontmatter.meta;
  const position = posts.findIndex((post) => post.slug === slug);
  const older = position === -1 ? undefined : posts[position + 1];

  return (
    <>
      <ReadingProgress />
      <header className={styles.head}>
        <Link className={cs(label, styles.back)} to="/posts">
          ← all posts
        </Link>
        <h1 className={styles.title}>{meta?.title}</h1>
        <div className={styles.meta}>
          {meta?.date && <PostDate className={styles.emphasis} date={meta.date} />}
          <em className={styles.emphasis}>{minutesToRead(postData.html)} min read</em>
          {meta?.tags && <Tags tags={meta.tags} />}
        </div>
      </header>
      {meta?.image && (
        <div className={styles.image}>
          <Image src={meta.image} layout="fullWidth" alt={meta.title} />
        </div>
      )}
      <article className={prose} dangerouslySetInnerHTML={{ __html: postData.html }} />
      <p className={styles.offer}>
        AI needs good code to write good code.{' '}
        <Link className={styles.offerLink} to="/contact">
          Book a call
        </Link>
        .
      </p>
      {older && (
        <Link className={styles.next} to={`/posts/${older.slug}`}>
          <small className={label}>Next post</small>
          <strong className={styles.nextTitle}>
            {older.title} <span className={styles.nextArrow}>↗</span>
          </strong>
        </Link>
      )}
    </>
  );
}
