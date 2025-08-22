import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Trophy, Target, Users, Home } from 'lucide-react';
import CalendarSection from './sections/CalendarSection';
import PositionsSection from './sections/PositionsSection';
import ScorersSection from './sections/ScorersSection';
import TeamsSection from './sections/TeamsSection';

const Tournament: React.FC = () => {
  const { category, gender } = useParams<{ category: string; gender: string }>();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('calendar');

  const menuItems = [
    { id: 'calendar', label: 'Calendario', icon: Calendar },
    { id: 'positions', label: 'Posiciones', icon: Trophy },
    { id: 'scorers', label: 'Goleadores', icon: Target },
    { id: 'teams', label: 'Equipos', icon: Users },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'calendar':
        return <CalendarSection category={category!} gender={gender!} />;
      case 'positions':
        return <PositionsSection category={category!} gender={gender!} />;
      case 'scorers':
        return <ScorersSection category={category!} gender={gender!} />;
      case 'teams':
        return <TeamsSection category={category!} gender={gender!} />;
      default:
        return <CalendarSection category={category!} gender={gender!} />;
    }
  };

  return (
    <div className="min-h-screen">
      <div className="bg-slate-800/95 backdrop-blur-sm shadow-lg border-b border-blue-500/20">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="p-2 text-blue-300 hover:text-cyan-400 transition-colors duration-300"
              >
                <Home className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  BLUE LOCK 2025
                </h1>
                <p className="text-blue-200 capitalize text-sm sm:text-base">
                  {category} - {gender === 'male' ? 'Masculino' : 'Femenino'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="bg-slate-800/90 backdrop-blur-sm shadow-md sticky top-0 z-10 border-b border-blue-500/10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex space-x-4 sm:space-x-8 overflow-x-auto">
            {menuItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex items-center space-x-2 py-4 px-2 whitespace-nowrap transition-all duration-300 text-sm sm:text-base ${
                  activeSection === id
                    ? 'text-cyan-400 border-b-2 border-cyan-400 shadow-lg shadow-cyan-400/20'
                    : 'text-blue-200 hover:text-cyan-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderSection()}
      </main>
    </div>
  );
};

export default Tournament;