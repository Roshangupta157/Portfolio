import { Layers } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['C++', 'JavaScript', 'HTML', 'SQL'],
      icon: '💻'
    },
    {
      title: 'Web Technologies',
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Bootstrap', 'CSS'],
      icon: '🌐'
    },
    {
      title: 'CS Fundamentals',
      skills: ['Data Structures & Algorithms', 'Operating Systems', 'OOP', 'DBMS'],
      icon: '📚'
    },
    {
      title: 'Authentication & Tools',
      skills: ['JWT', 'bcrypt.js', 'Git', 'GitHub', 'Netlify', 'Render'],
      icon: '🔧'
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Layers className="text-cyan-400" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">My Tech Stack</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 text-gray-200 rounded-lg border border-cyan-400/20 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
