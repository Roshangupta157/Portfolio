import { ExternalLink, Code } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Skill Swap',
      subtitle: 'Full-Stack MERN App',
      description: 'A full-stack MERN application enabling users to exchange skills through intelligent profile-based matching.',
      highlights: [
        'Secured user authentication with JWT and MongoDB',
        'Modern, responsive UI using React.js and Tailwind CSS',
        'Real-time notifications and chat system',
        'Boosted user interaction by 30%',
        'Deployed on Netlify (frontend) and Render (backend)'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
      link: '#',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'To-Do List Application',
      subtitle: 'MERN Stack Project',
      description: 'A comprehensive task management application with RESTful APIs and secure authentication.',
      highlights: [
        'RESTful APIs with MongoDB for CRUD operations',
        'Secure authentication with JWT and bcrypt.js',
        'Task prioritization and status tracking',
        'Improved user satisfaction by 20%',
        'Full-stack deployment on Netlify and Render'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt.js', 'Tailwind CSS'],
      link: '#',
      gradient: 'from-cyan-500 to-blue-500'
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Code className="text-cyan-400" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-cyan-400 text-sm">{project.subtitle}</p>
                  </div>
                  <a
                    href={project.link}
                    className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300"
                  >
                    <ExternalLink size={20} className="text-cyan-400" />
                  </a>
                </div>

                <p className="text-gray-400 mb-6">{project.description}</p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
