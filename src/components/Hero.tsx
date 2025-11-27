import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-cyan-400 text-lg">Hi, I'm</p>
            <h1 className="text-6xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Roshan Kumar
              </span>
              <br />
              <span className="text-white">Gupta</span>
            </h1>
          </div>

          <p className="text-xl text-gray-400 leading-relaxed">
            Transforming Concepts into<br />
            <span className="text-white font-semibold">Seamless User Experiences</span>
          </p>

          <p className="text-gray-400 max-w-lg">
            Final-year B.Tech student at NIT Jamshedpur specializing in full-stack web development.
            Passionate about building scalable, user-centric web applications.
          </p>

          <div className="flex gap-4 pt-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2"
            >
              View My Work <ArrowRight size={20} />
            </a>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/roshangupta0904"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/roshangupta0904"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:roshangupta0904@gmail.com"
              className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative w-full max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-3xl opacity-30"></div>
            <img
              src="/ROSHAN PHOTO.jpg"
              alt="Roshan Kumar Gupta"
              className="relative rounded-3xl w-full border-2 border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
