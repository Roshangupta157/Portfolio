import { Mail, Phone, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'roshangupta0904@gmail.com',
      href: 'mailto:roshangupta0904@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-8340768927',
      href: 'tel:+918340768927'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/roshangupta0904',
      href: 'https://github.com/roshangupta0904'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/roshangupta0904',
      href: 'https://linkedin.com/in/roshangupta0904'
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-400 text-lg">
            I'm currently looking for opportunities. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <a
                key={index}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : undefined}
                rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 group"
              >
                <Icon className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />
                <p className="text-gray-400 text-sm mb-1">{info.label}</p>
                <p className="text-white font-medium break-all">{info.value}</p>
              </a>
            );
          })}
        </div>

        <div className="text-center pt-12 border-t border-white/10">
          <p className="text-gray-400">
            © 2024 Roshan Kumar Gupta. Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </section>
  );
}
