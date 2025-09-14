import Layout from "@/components/Layout";

export default function Services() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white shadow rounded-lg">
          <h2 className="text-xl text-black font-semibold mb-2">
            Web Development
          </h2>
          <p className="text-gray-600">
            Build modern and responsive websites with Next.js and React.
          </p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-2 text-black">
            UI/UX Design
          </h2>
          <p className="text-gray-600">
            Create intuitive and engaging user interfaces that users love.
          </p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-2 text-black">
            Mobile App Development
          </h2>
          <p className="text-gray-600">
            Develop fast and scalable mobile applications for iOS and Android.
          </p>
        </div>
      </div>
    </Layout>
  );
}
