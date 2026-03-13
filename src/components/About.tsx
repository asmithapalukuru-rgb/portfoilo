import { Target, Smile } from 'lucide-react';

export default function About() {
  const hobbies = [
    'Learning New Technologies',
    'Listening to Music',
    'Exploring Web Development',
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Target className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Career Objective</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Motivated and enthusiastic B.Tech student with interest in web development and programming.
              Skilled in frontend and backend website development and eager to apply technical knowledge to
              real-world projects while continuously improving skills in the IT field.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center">
                <Smile className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Hobbies & Interests</h3>
            </div>
            <ul className="space-y-3">
              {hobbies.map((hobby, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                  {hobby}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
