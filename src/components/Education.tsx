import { GraduationCap } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'B.Tech – Artificial Intelligence & Machine Learning',
      institution: 'Santhiram Engineering College',
      year: '2029 (Expected)',
      icon: '🎓',
    },
    {
      degree: 'Intermediate (12th Grade)',
      institution: 'Velocity Junior College',
      year: 'Completed',
      icon: '📚',
    },
    {
      degree: 'SSC (10th Grade)',
      institution: 'Icon E-Learning English Medium High School',
      year: 'Completed',
      icon: '🏫',
    },
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
          Education
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  <GraduationCap className="text-white" size={32} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-600 mb-1">{edu.institution}</p>
                  <p className="text-blue-600 font-semibold">{edu.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
