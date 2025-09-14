import Layout from "@/components/Layout";

export default function Users({ users, now }) {
  return (
    <Layout>
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Users (SSR)</h1>
      <p className="text-sm text-gray-500 mb-4">Server Time: {now}</p>

      <ul className="space-y-3">
        {users.map((u) => (
          <li key={u.id} className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-xl text-black font-semibold">{u.name}</h2>
            <p className="text-gray-600">{u.email}</p>
            <p className="text-gray-600">{u.phone}</p>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-gray-500">
        Page is rendered on every request
      </p>
    </Layout>
  );
}

// SSR Function
export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return {
    props: {
      users,
      now: new Date().toLocaleString(), // Server time
    },
  };
}
