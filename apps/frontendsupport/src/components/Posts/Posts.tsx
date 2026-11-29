import cs from 'classnames';
import { Link } from 'react-router';

import { it, label } from '~/design/tokens.css';

import type { PostData } from '../../types/post';
import { PostDate, Tags } from './PostMeta';
import * as styles from './Posts.css';
import { useStaggeredReveal } from './useStaggeredReveal';

interface PostsProps {
  posts: PostData[];
}

export function Posts({ posts }: PostsProps): JSX.Element {
  const [rows, revealed] = useStaggeredReveal<HTMLDivElement>(posts.map((post) => post.slug));

  return (
    <>
      <h1 className={styles.head}>
        <span className={styles.headLine}>
          <span className={cs(it, styles.headText)}>Leading from</span>
        </span>
        <span className={styles.headLine}>
          <span className={styles.headText}>the front(end)</span>
        </span>
      </h1>
      {posts.length > 0 && (
        <div className={cs(label, styles.count)}>
          <span>
            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
          </span>
          <span>newest first</span>
        </div>
      )}
      <div ref={rows}>
        {posts.map((post, index) => (
          <Link
            key={post.slug}
            to={`/posts/${post.slug}`}
            className={cs(styles.row, { [styles.rowIn]: revealed.has(post.slug) })}
            data-reveal={post.slug}
          >
            <span className={styles.index}>
              {index + 1}/{posts.length}
            </span>
            <div>
              <h2 className={styles.title}>{post.title}</h2>
              {post.description && <p className={styles.description}>{post.description}</p>}
            </div>
            <div className={styles.meta}>
              {post.date && <PostDate className={styles.date} date={post.date} />}
              {post.tags && <Tags tags={post.tags} />}
            </div>
            <span className={styles.go}>↗</span>
          </Link>
        ))}
      </div>
    </>
  );
}
