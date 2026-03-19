import type { Comment } from "../types/post-types";

interface Props {
  comments: Comment[];
}

export default function CommentSection({ comments }: Props) {
  return (
    <div className="mt-3">
      <h6>Comentários</h6>

      {comments.map((c) => (
        <div key={c.id} className="border rounded p-2 mb-2">
          <strong>{c.user}</strong>

          <p className="mb-0">{c.text}</p>
        </div>
      ))}
    </div>
  );
}
