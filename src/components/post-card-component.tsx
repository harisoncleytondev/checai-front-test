import { useState } from "react";
import type { Post } from "../types/post-types";
import CommentSection from "./comment-section-component";

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  const [likes, setLikes] = useState<number>(0);
  const [showComments, setShowComments] = useState<boolean>(false);

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <div className="d-flex align-items-center mb-3">
          <img
            src={post.avatar}
            width={40}
            height={40}
            className="rounded-circle me-2"
          />

          <div>
            <strong>{post.name}</strong>
            <div className="text-muted small">{post.username}</div>
          </div>
        </div>

        <p>{post.text}</p>

        <img src={post.image} className="img-fluid rounded mb-3" />

        <div className="d-flex gap-3">
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => setLikes(likes + 1)}
          >
            ❤️ {likes}
          </button>

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setShowComments(!showComments)}
          >
            💬 Comentários
          </button>
        </div>

        {showComments && <CommentSection comments={post.comments} />}
      </div>
    </div>
  );
}
