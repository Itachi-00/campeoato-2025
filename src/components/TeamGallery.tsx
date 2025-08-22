import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, User } from 'lucide-react';

interface Player {
  id: number;
  name: string;
  position: string;
  number: number;
  age: number;
  image: string;
}

const TeamGallery: React.FC = () => {
  const { category, gender, teamId } = useParams<{ 
    category: string; 
    gender: string; 
    teamId: string; 
  }>();
  const navigate = useNavigate();

  // Mock data - replace with real data
  const teamName = teamId?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Equipo';
  
  const players: Player[] = [
    {
      id: 1,
      name: 'Carlos Rodríguez',
      position: 'Delantero',
      number: 9,
      age: 24,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 2,
      name: 'Miguel Santos',
      position: 'Mediocampista',
      number: 10,
      age: 26,
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 3,
      name: 'Diego López',
      position: 'Defensor',
      number: 4,
      age: 28,
      image: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 4,
      name: 'Fernando García',
      position: 'Portero',
      number: 1,
      age: 30,
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 5,
      name: 'Antonio Ruiz',
      position: 'Mediocampista',
      number: 8,
      age: 25,
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 6,
      name: 'Luis Morales',
      position: 'Delantero',
      number: 11,
      age: 23,
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 7,
      name: 'Pedro Hernández',
      position: 'Defensor',
      number: 3,
      age: 27,
      image: 'https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
    {
      id: 8,
      name: 'Roberto Torres',
      position: 'Mediocampista',
      number: 6,
      age: 29,
      image: 'https://images.pexels.com/photos/1043472/pexels-photo-1043472.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    },
  ];

  const handleBack = () => {
    navigate(`/tournament/${category}/${gender}`);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-slate-800/95 backdrop-blur-sm shadow-lg border-b border-blue-500/20">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBack}
              className="p-2 text-blue-300 hover:text-cyan-400 transition-colors duration-300"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">{teamName}</h1>
                <p className="text-blue-200 capitalize text-sm sm:text-base">
                  Plantilla - {category} {gender === 'male' ? 'Masculino' : 'Femenino'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-4">JUGADORES</h2>
          <p className="text-blue-200 text-center text-sm sm:text-base">Conoce a todos los integrantes de la plantilla</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {players.map((player) => (
            <div
              key={player.id}
              className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/20"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-white">{player.name}</h3>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm sm:text-base shadow-lg shadow-cyan-400/30">
                    {player.number}
                  </div>
                </div>
                
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-200">Posición:</span>
                    <span className="font-semibold text-cyan-400">{player.position}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-200">Edad:</span>
                    <span className="font-semibold text-white">{player.age} años</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-blue-500/20">
                  <div className="flex items-center justify-center space-x-2 text-blue-300">
                    <User className="w-4 h-4" />
                    <span className="text-xs sm:text-sm">#{player.number} • {player.position}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div className="text-center mt-8 sm:mt-12">
          <button
            onClick={handleBack}
            className="bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-600 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-400/30 text-sm sm:text-base"
          >
            Volver a Equipos
          </button>
        </div>
      </main>
    </div>
  );
};

export default TeamGallery;