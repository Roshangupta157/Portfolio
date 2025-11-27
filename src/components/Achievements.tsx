import { Trophy } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'JEE Main 2022',
      description: 'AIR 21991 (97.58 percentile)',
      detail: 'Among 1 million+ candidates',
      icon: '🎯'
    },
    {
      title: 'OJASS \'23 Coding Event',
      description: '4th Rank',
      detail: 'NIT Jamshedpur',
      icon: '🏆'
    },
    {
      title: 'Technica Coding Contest',
      description: '5th Rank',
      detail: 'NIT Jamshedpur',
      icon: '🥈'
    },
    {
      title: 'Coding Ninjas Competition',
      description: '49th Rank',
      detail: 'College-wide competition',
      icon: '💪'
    }
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Trophy className="text-cyan-400" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">Achievements</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{achievement.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{achievement.title}</h3>
              <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                {achievement.description}
              </p>
              <p className="text-sm text-gray-400">{achievement.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
