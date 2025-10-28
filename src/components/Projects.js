import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'JustPark.LK',
      description: ' A Flutter app using IoT and Node.js enables real-time parking spot finding, reservation, and management with live availability updates.',
      image: '/justpark.jpg',
      techStack: ['Flutter', 'Dart', 'Node.js','MySQL', 'IoT'],
      githubUrl: 'https://github.com/rkshan/mobileapp_justparklk.git',
      liveUrl: ''
    },
    {
      id: 2,
      title: 'FitTracker',
      description: 'A fitness tracking app with Firebase authentication and data storage, offering real-time progress visualization and a smooth, responsive user interface.',
      image: '/2.png',
      techStack: ['Flutter', 'Dart', 'Firebase'],
      githubUrl: 'https://github.com/rkshan/fitness_tracker_app.git',
      liveUrl: 'https://www.linkedin.com/posts/rukshan-samarakoon-b01320236_codealpha-internship-flutter-activity-7370877645057806336-nfkH?utm_source=share&utm_medium=member_desktop&rcm=ACoAADrHrDEBvYyYuDx_suKAPOTRQUrvOldxz6E'
    },
    {
      id: 3,
      title: 'QuoteGene',
      description: 'A motivational quotes app with a clean, elegant UI built using Flutter. Utilizes setState() for smooth and efficient UI updates.',
      image: '/3.png',
      techStack: ['Flutter','Dart'],
      githubUrl: 'https://github.com/rkshan/Quote_Generator_App.git',
      liveUrl: 'https://www.linkedin.com/posts/rukshan-samarakoon-b01320236_codealpha-codealpha-internship-activity-7368517575061798913-TCLt?utm_source=share&utm_medium=member_desktop&rcm=ACoAADrHrDEBvYyYuDx_suKAPOTRQUrvOldxz6E'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">My Projects</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Here are some of my recent mobile app projects. Each one showcases different
            technologies and approaches to solving real-world problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full"
                  >
                    <Github size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full"
                  >
                    <ExternalLink size={20} />
                  </motion.a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-slate-800 border-2 border-blue-500/30 rounded-full"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-2 h-2 bg-blue-500 rounded-full"
            ></motion.div>
            <span className="text-blue-400 font-semibold text-sm md:text-base">
              New Projects are Coming Soon
            </span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.3 }}
              className="w-2 h-2 bg-purple-500 rounded-full"
            ></motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
