import { useEffect, useState } from 'react';

import type { PostData } from '../../types/post';

export function usePostsList(): PostData[] {
  const [posts, setPosts] = useState<PostData[]>([]);

  useEffect(() => {
    fetch('/posts/posts-list.json')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(console.error);
  }, []);

  return posts;
}
