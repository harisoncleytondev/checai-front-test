import { posts } from "../data/posts";
import PostCard from "./post-card-component";

export default function Feed() {
  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
