
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-blue-200 flex flex-col items-center justify-center p-5">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        <h1 className="text-3xl font-bold text-purple-600 mb-4">
          Welcome to Noli Website!
        </h1>

        <p className="text-gray-600 mb-6">
          Hello! My name is Noli. Welcome to my simple Next.js website.
        </p>

        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition duration-300">
          Get Started
        </button>

      </div>

      <p className="text-gray-600 text-sm mt-6">
        © 2026 My Website
      </p>

    </div>
  );
}
