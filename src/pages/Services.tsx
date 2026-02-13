import React from "react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    title: "Personal Life Guidance",
    description:
      "Get clarity, direction, and confidence. We help you overcome confusion and make the right decisions in life.",
    icon: "💡",
  },
  {
    title: "Career Mentorship",
    description:
      "Choose the right career path based on your strengths, interests, and future opportunities.",
    icon: "🎯",
  },
  {
    title: "Motivation & Mindset",
    description:
      "Improve your mindset, build discipline, and achieve personal growth through continuous guidance.",
    icon: "🔥",
  },
  {
    title: "Relationship Support",
    description:
      "Find peace and balance in relationships with expert guidance to handle conflicts and communication.",
    icon: "❤️",
  },
  {
    title: "Life Planning Sessions",
    description:
      "Create step-by-step plans for your goals, future vision, and self-improvement journey.",
    icon: "📘",
  },
];

export default function Services() {
  const navigate = useNavigate();

  const handleServiceClick = (title: string) => {
    if (title === "Personal Life Guidance") {
      navigate("/personal-life-guidance");
    }
  };

  return (
    <div className="px-6 md:px-20 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Our Services</h1>
      <p className="text-center text-gray-600 mb-10">
        Waymaker helps people find clarity, confidence, and direction in life.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div
            key={idx}
            className={`p-6 border rounded-xl shadow-md bg-white hover:scale-105 transition-transform ${
              service.title === "Personal Life Guidance" 
                ? "cursor-pointer hover:shadow-lg" 
                : ""
            }`}
            onClick={() => handleServiceClick(service.title)}
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
