import Layout from "@/components/Layout";

export default function Posts({ posts }) {
  return (
    <Layout>
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Latest Posts (SSG) (Build Time)
      </h1>

      <ul className="space-y-3">
        {posts.map((p) => (
          <li key={p.id} className="p-4 bg-blue-200 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black">{p.title}</h2>
            <p className="text-gray-600">{p.body}</p>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-gray-500">Page generated at build time</p>
    </Layout>
  );
}

export async function getStaticProps() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
  const posts = await response.json();

  return {
    props: { posts },
    revalidate: 60,
  };
}
