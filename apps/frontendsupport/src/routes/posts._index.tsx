import { Posts } from '../components/Posts/Posts';
import { usePostsList } from '../components/Posts/usePostsList';

export default function PostsHome(): JSX.Element {
  const posts = usePostsList();

  return <Posts posts={posts} />;
}
