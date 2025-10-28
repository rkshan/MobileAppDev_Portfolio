import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Palette, Code, Cloud, Shield, Headphones } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Assist in developing mobile applications for Android and iOS using Flutter and React Native.',
      features: ['Cross-Platform Development', 'Custom UI Implementation', 'Responsive Design']
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Support in designing and improving user-friendly, engaging interfaces.',
      features: ['Wireframing & Prototyping', 'User Interface Enhancement', 'Consistent Design Systems']
    },
    {
      icon: Code,
      title: 'App Maintenance',
      description: 'Assist in testing, debugging, and optimizing mobile apps for better performance.',
      features: ['Bug Fixes', 'Feature Updates', 'App Updates & Version Control (Git)']
    },
    {
      icon: Cloud,
      title: 'Backend Integration',
      description: 'Work on connecting apps with APIs and databases for dynamic features.',
      features: ['RESTful API Integration', 'Firebase & MySQL Connectivity', 'Database Services']
    },
    {
      icon: Shield,
      title: 'App Security',
      description: 'Learn and apply essential security practices to ensure safe user data handling.',
      features: ['Secure Authentication (JWT, Firebase Auth)', 'Data Validation & Encryption Basics',]
    },
    {
      icon: Headphones,
      title: 'Team Collaboration & Learning',
      description: 'Participate in team projects, agile sprints, and knowledge sharing.',
      features: ['Code Reviews & Git Collaboration',  'Adapting to New Technologies']
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">My Capabilities</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Developing cross-platform mobile applications with Flutter and React Native — focusing on performance, design, and user experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-slate-700 rounded-xl p-6 hover:shadow-lg hover:bg-slate-600 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-500/20 rounded-lg mr-4">
                  <service.icon size={24} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
              </div>

              <p className="text-gray-300 mb-4">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-gray-400">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
