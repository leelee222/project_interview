import axios from 'axios';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  image: string;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
  user: User;
  tags: string[];
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

export const fetchPosts = async (limit = 10, skip = 0): Promise<PostsResponse> => {
  const res = await axios.get(`https://dummyjson.com/posts?limit=${limit}&skip=${skip}`);
  const data = res.data as PostsResponse;
  
  const postsWithUsers = await Promise.all(
    data.posts.map(async (post) => {
      try {
        const userRes = await axios.get(`https://dummyjson.com/users/${post.userId}`);
        const user = userRes.data;
        return {
          ...post,
          user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            username: user.username,
            image: user.image,
          },
        };
      } catch {
        return {
          ...post,
          user: {
            id: post.userId,
            firstName: 'Unknown',
            lastName: 'User',
            username: 'unknown',
            image: 'https://dummyjson.com/icon/unknown/128',
          },
        };
      }
    })
  );

  return {
    ...data,
    posts: postsWithUsers,
  };
};
