type Props = { params: { slug: string } };

export default async function Page({ params }: Props) {
  const { slug } = params;
  const post = await fetchPost(slug);

  if (!post) {
    return (
      <article>
        <h1>Post not found ❌</h1>
        <p>The blog post you are looking for does not exist.</p>
      </article>
    );
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

async function fetchPost(
  slug: string
): Promise<{ userId: number; id: number; title: string; body: string } | null> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${slug}`, {
    next: { revalidate: 60 }, // ISR: revalidate every 60s (optional)
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}
