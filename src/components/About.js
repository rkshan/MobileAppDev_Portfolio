import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Target, Heart } from 'lucide-react';

const About = () => {
  const skills = [
    'Flutter',
    'Dart',
    'JavaScript',
    'Java',
    'Node.js',
    'Firebase',
    'MySQL',
    'Figma',

  ];

  const achievements = [
    { icon: Award, title: 'Mobile Development Enthusiast', desc: 'Passionate about creating Flutter & React Native apps.' },
    { icon: Target, title: 'Practical Project Experience', desc: 'Built and published several mobile apps.' },
    { icon: Heart, title: 'Fast Learner & Team Player', desc: 'Always improving and contributing to quality projects.' },
  ];

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-blue-500 shadow-2xl">
                <img
                  src="https://avatars.githubusercontent.com/u/230848082?v=4"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/30 rounded-full opacity-50 -z-10"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/30 rounded-full opacity-50 -z-10"></div>
            </div>
          </motion.div>

          {/* Passionate Developer Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white h-full">
              
              <h3 className="text-2xl font-bold mb-4">Passionate Developer</h3>
              <p className="text-lg leading-relaxed">
               I am an enthusiastic Mobile App Developer seeking an internship opportunity to apply my skills in Flutter,
Dart, and React Native. I aim to gain practical experience, learn from industry professionals, and contribute
to developing innovative mobile applications. Passionate about building scalable and seamless
cross-platform solutions with a focus on performance, usability, and clean UI design.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Skills & Expertise</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-700 rounded-lg p-4 text-center hover:bg-slate-600 transition-colors duration-200"
              >
                <span className="font-semibold text-gray-100">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors duration-200"
            >
              <achievement.icon size={48} className="mx-auto mb-4 text-blue-400" />
              <h4 className="text-xl font-bold text-white mb-2">{achievement.title}</h4>
              <p className="text-gray-300">{achievement.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
