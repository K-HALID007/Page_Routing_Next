import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="gap-6  items-center sm:flex-row sm:justify-center">
        <h1 className="text-4xl font-bold text-center text-blue-600 p-6 mb-4 sm:mb-0">
          Welcome to Tech-World
        </h1>
        <br />
        <p className="text-gray-400 text-lg mb-6 text-center">
          This is the home page of our simple Tech-World App.
        </p>
      </div>
    </Layout>
  );
}
