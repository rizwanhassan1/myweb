import Image from "next/image";

export default function About() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">About Me</h2>
      <Image
        src="/2.jpg"
        alt="About Picture"
        width={300}
        height={350}
        className="mx-auto rounded-lg shadow mb-6"
      />
      <p className="max-w-2xl mx-auto">
        I am a web developer with experience in building responsive and user-friendly websites using Next.js and Tailwind CSS. I love creating clean and simple designs.
      </p>
    </div>
  );
}
