
import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center flex flex-col items-center shadow-lg transition-transform duration-300 hover:scale-105 h-full">
    <div className="mb-4 text-emerald-300">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-200">{description}</p>
  </div>
);
