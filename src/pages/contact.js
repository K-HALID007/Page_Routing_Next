import Layout from "@/components/Layout";


export default function Contact() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Contact Us</h1>
      <p className="text-gray-700 text-lg mb-4">
        We like to hear from you! Reach us at:
      </p>
      <ul className="space-y-2 text-gray-800">
        <li>Phone No - 9823918392</li>
        <li>Email ID - info@nextcorealliance.net</li>
      </ul>
    </Layout>
  );
}
