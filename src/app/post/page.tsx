// app/posts2/page.tsx
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default async function PostsPage({ searchParams }: { searchParams: { limit?: string } }) {
  // 1. Hacer fetch a la API
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  // 2. Tomar solo los primeros 'limit' posts
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;
  const primeros = posts.slice(0, limit);

  // 3. Renderizar
  return (
    <div>
      <h1>Posts dinámicos (limit: {limit})</h1>
      <ul>
        {primeros.map((post: Post) => (
          <li key={post.id}>
            <strong>{post.id}.</strong> {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
