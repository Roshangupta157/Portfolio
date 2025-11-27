import { GraduationCap } from 'lucide-react';

export default function About() {
  const education = [
    {
      institution: 'National Institute of Technology, Jamshedpur',
      degree: 'B.Tech in Electronics and Communication Engineering',
      period: '2022 – Present',
      icon: '🎓'
    },
    {
      institution: 'Guru Gobind Singh Public School, Sector 5, B.S.City',
      degree: 'Class 12 (CBSE)',
      period: '2021 – 2022',
      score: '80.4%',
      icon: '📚'
    },
    {
      institution: 'Guru Gobind Singh Public School, Sector 5, B.S.City',
      degree: 'Class 10 (CBSE)',
      period: '2019 – 2020',
      score: '88.2%',
      icon: '📖'
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <GraduationCap className="text-cyan-400" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">Education</h2>
        </div>

        <div className="grid gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{edu.icon}</div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl font-semibold text-white">{edu.institution}</h3>
                    <span className="text-cyan-400 text-sm">{edu.period}</span>
                  </div>
                  <p className="text-gray-400">{edu.degree}</p>
                  {edu.score && (
                    <p className="text-gray-300 mt-2">Percentage: <span className="text-cyan-400 font-semibold">{edu.score}</span></p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
