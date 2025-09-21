import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-16 bg-green-200">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center text-center md:text-left gap-8">
        {/* Left Side Text */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-4">Hi, I am Rizwan Hassan 👋</h2>
          <p className="text-lg mb-6">
            A passionate{" "}
            <span className="font-semibold text-blue-600">Web Developer</span>{" "}
            who loves building modern, responsive, and user-friendly websites.
            I specialize in <strong>Next.js, TypeScript, and Tailwind CSS</strong>.
          </p>
          <a
            href="/about"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Learn More
          </a>
        </div>

        {/* Right Side Image */}
        <div className="flex-1">
          <Image
            src="/new.jpg"
            alt="Profile Picture"
            width={400}
            height={400}
            className="rounded-lg shadow-lg mx-auto"
          />
        </div>
      </section>

      {/* Projects Section */}
      <section>
        <h3 className="text-3xl font-bold text-center mb-10">My Projects</h3>
        <div className="grid gap-8 md:grid-cols-3">
          {/* Project 1 */}
          <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
            <Image
              src="/ec.png"
              alt="Project 1"
              width={400}
              height={250}
              className="rounded mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">E-Commerce Website</h4>
            <p className="text-sm text-gray-600">
              A modern online store built with Next.js, TypeScript, and Tailwind CSS.
            </p>
          </div>

          {/* Project 2 */}
          <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
            <Image
              src="/po.png"
              alt="Project 2"
              width={400}
              height={250}
              className="rounded mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Portfolio Website</h4>
            <p className="text-sm text-gray-600">
              A personal portfolio showcasing skills, projects, and contact details.
            </p>
          </div>

          {/* Project 3 */}
          <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
            <Image
              src="/bl.png"
              alt="Project 3"
              width={400}
              height={250}
              className="rounded mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Blog Platform</h4>
            <p className="text-sm text-gray-600">
              A blogging platform with dynamic pages and clean UI built in Next.js.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
