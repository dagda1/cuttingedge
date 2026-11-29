import * as styles from './Posts.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

interface PostDateProps {
  date: string;
  className?: string;
}

export function PostDate({ date, className }: PostDateProps): JSX.Element {
  const parsed = new Date(date);

  return (
    <time className={className} dateTime={parsed.toISOString().slice(0, 10)}>
      {dateFormat.format(parsed)}
    </time>
  );
}

interface TagsProps {
  tags: readonly string[];
}

export function Tags({ tags }: TagsProps): JSX.Element {
  return (
    <div className={styles.tags}>
      {tags.map((tag) => (
        <span key={tag} className={styles.tag}>
          {tag}
        </span>
      ))}
    </div>
  );
}
