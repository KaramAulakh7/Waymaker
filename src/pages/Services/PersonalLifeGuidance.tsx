import { ArrowLeft, Target, Heart, Brain, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ConsultationBooking from "./ConsultationBooking";

export default function PersonalLifeGuidance() {
  const navigate = useNavigate();
  const [showBooking, setShowBooking] = useState(false);

  return (
    <div className="px-6 md:px-20 py-10">
      <button
        onClick={() => navigate("/services")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Services
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-yellow-100 rounded-full">
              <Target className="w-16 h-16 text-yellow-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Personal Life Guidance</h1>
          <p className="text-xl text-gray-600">
            Get clarity, direction, and confidence. We help you overcome confusion and make the right decisions in life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-blue-50 p-6 rounded-xl">
            <Heart className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Building Confidence</h3>
            <p className="text-gray-700">
              Develop self-esteem and belief in your abilities to pursue your goals with certainty.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-xl">
            <Brain className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Improving Decision-Making</h3>
            <p className="text-gray-700">
              Learn frameworks to make better choices aligned with your values and long-term vision.
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-xl">
            <Compass className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Overcoming Self-Doubt</h3>
            <p className="text-gray-700">
              Break free from limiting beliefs and develop a positive, empowering mindset.
            </p>
          </div>

          <div className="bg-orange-50 p-6 rounded-xl">
            <Target className="w-12 h-12 text-orange-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Creating Clear Life Direction</h3>
            <p className="text-gray-700">
              Define your purpose and create a roadmap for achieving your personal and professional goals.
            </p>
          </div>

          <div className="bg-pink-50 p-6 rounded-xl">
            <Heart className="w-12 h-12 text-pink-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Developing Healthy Habits</h3>
            <p className="text-gray-700">
              Build sustainable routines that support your physical, mental, and emotional well-being.
            </p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-xl">
            <Brain className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Managing Stress and Emotions</h3>
            <p className="text-gray-700">
              Learn effective techniques to handle pressure and maintain emotional balance.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-4">Start Your Journey Today</h2>
          <p className="text-gray-600 mb-6">
            Take the first step towards a clearer, more purposeful life with Waymaker's personal guidance.
          </p>
          <button 
            onClick={() => setShowBooking(true)}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Book a Consultation
          </button>
        </div>
      </div>
      
      {showBooking && (
        <ConsultationBooking onClose={() => setShowBooking(false)} />
      )}
    </div>
  );
}
