export interface Comment {
  id: number;
  user: string;
  text: string;
}

export interface Post {
  id: number;
  name: string;
  username: string;
  avatar: string;
  text: string;
  image: string;
  comments: Comment[];
}
