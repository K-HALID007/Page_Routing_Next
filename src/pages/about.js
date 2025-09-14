import Layout from "@/components/Layout";


export default function About() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">About Us</h1>
        <p className="text-gray-700 text-lg leading-relaxed">
          Welcome to the About page of our Next.js app built using the Page
          Router.
          <br />
          We are passionate about building modern, fast, and scalable web apps.
        </p>
      </div>
    </Layout>
  );
}
