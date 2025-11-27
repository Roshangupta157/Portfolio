import { Users } from 'lucide-react';

export default function Leadership() {
  const roles = [
    {
      title: 'Class Representative',
      organization: 'Electronics and Communication Engineering',
      period: 'Batch 2022',
      description: 'Leading the ECE batch and coordinating with faculty',
      icon: '👥'
    },
    {
      title: 'Joint Core Member',
      organization: 'Cultural Fest Culfest \'23',
      period: '2023',
      description: 'Organized and managed cultural events',
      icon: '🎭'
    },
    {
      title: 'Coordinator',
      organization: 'Sports Fest Urja \'24',
      period: '2024',
      description: 'Coordinated sports events and activities',
      icon: '⚽'
    },
    {
      title: 'House Captain',
      organization: 'School Leadership',
      period: 'School Years',
      description: 'Led 500+ students and managed school events',
      icon: '🎓'
    }
  ];

  return (
    <section id="leadership" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Users className="text-cyan-400" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">Leadership & Responsibilities</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {roles.map((role, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{role.icon}</div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl font-semibold text-white">{role.title}</h3>
                    <span className="text-cyan-400 text-sm">{role.period}</span>
                  </div>
                  <p className="text-gray-300 font-medium mb-2">{role.organization}</p>
                  <p className="text-gray-400 text-sm">{role.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
