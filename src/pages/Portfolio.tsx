import { Goal, Brain, HeartHandshake, CalendarCheck } from "lucide-react";

const portfolioItems = [
  {
    title: "Guided a student to choose the right career",
    description:
      "Helped a confused student find the best career path and build a roadmap for success.",
    icon: <Goal className="w-12 h-12 text-green-600" />,
  },
  {
    title: "Transformed mindset & confidence",
    description:
      "Helped an individual overcome self-doubt and achieve a disciplined lifestyle.",
    icon: <Brain className="w-12 h-12 text-blue-600" />,
  },
  {
    title: "Improved relationship communication",
    description:
      "Guided a couple to understand each other better and resolve conflicts peacefully.",
    icon: <HeartHandshake className="w-12 h-12 text-red-600" />,
  },
  {
    title: "Life planning for long-term growth",
    description:
      "Created a detailed action plan for a person struggling with life direction.",
    icon: <CalendarCheck className="w-12 h-12 text-purple-600" />,
  },
];

export default function Portfolio() {
  return (
    <div className="px-6 md:px-20 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Portfolio</h1>
      <p className="text-center text-gray-600 mb-10">
        Real stories of people who changed their life with Waymaker guidance.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {portfolioItems.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-xl shadow-md overflow-hidden"
          >
            <div className="p-6 flex justify-center">
              {item.icon}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
