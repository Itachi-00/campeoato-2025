import React from 'react';
import { Target, Award, Users } from 'lucide-react';

interface Scorer {
  id: number;
  name: string;
  team: string;
  goals: number;
  matches: number;
  image?: string;
}

interface TeamGoals {
  team: string;
  goals: number;
}

interface ScorersSectionProps {
  category: string;
  gender: string;
}

const ScorersSection: React.FC<ScorersSectionProps> = ({ category, gender }) => {
  // Mock data - replace with real data
  const topScorer: Scorer = {
    id: 1,
    name: 'Carlos Rodríguez',
    team: 'Águilas FC',
    goals: 12,
    matches: 8,
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
  };

  const topScorers: Scorer[] = [
    {
      id: 1,
      name: 'Carlos Rodríguez',
      team: 'Águilas FC',
      goals: 12,
      matches: 8,
    },
    {
      id: 2,
      name: 'Miguel Santos',
      team: 'Leones United',
      goals: 10,
      matches: 8,
    },
    {
      id: 3,
      name: 'Diego López',
      team: 'Tigres SC',
      goals: 8,
      matches: 7,
    },
  ];

  const topTeamGoals: TeamGoals[] = [
    { team: 'Águilas FC', goals: 18 },
    { team: 'Leones United', goals: 15 },
    { team: 'Tigres SC', goals: 12 },
  ];

  return (
    <div className="space-y-8">
      {/* Top Scorer Highlight */}
      <div className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-cyan-500/20 p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center flex items-center justify-center">
          <Target className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400 mr-3" />
          MÁXIMO GOLEADOR
        </h2>
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-8">
          <div className="relative">
            <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-cyan-400 shadow-xl shadow-cyan-400/30">
              <img
                src={topScorer.image}
                alt={topScorer.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-cyan-600 to-blue-500 text-white px-3 sm:px-4 py-2 rounded-full font-bold text-sm sm:text-lg shadow-lg shadow-cyan-400/30">
                {topScorer.goals} Goles
              </div>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{topScorer.name}</h3>
            <p className="text-lg sm:text-xl text-cyan-400 font-semibold mb-4">{topScorer.team}</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/30 p-3 sm:p-4 rounded-xl text-center border border-cyan-500/20">
                <div className="text-xl sm:text-2xl font-bold text-cyan-400">{topScorer.goals}</div>
                <div className="text-xs sm:text-sm text-blue-200">Goles</div>
              </div>
              <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/30 p-3 sm:p-4 rounded-xl text-center border border-blue-500/20">
                <div className="text-xl sm:text-2xl font-bold text-blue-400">{topScorer.matches}</div>
                <div className="text-xs sm:text-sm text-blue-200">Partidos</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Top 3 Individual Scorers */}
        <div className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-500/20 p-4 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 mr-2" />
            Top 3 Goleadores
          </h3>
          <div className="space-y-4">
            {topScorers.map((scorer, index) => (
              <div
                key={scorer.id}
                className={`flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl transition-all duration-300 hover:shadow-lg ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-900/50 to-amber-900/30 border border-yellow-400/30 hover:shadow-yellow-400/20' :
                  index === 1 ? 'bg-gradient-to-r from-slate-700/50 to-gray-700/30 border border-gray-400/30 hover:shadow-gray-400/20' :
                  'bg-gradient-to-r from-orange-900/50 to-red-900/30 border border-orange-400/30 hover:shadow-orange-400/20'
                }`}
              >
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base ${
                  index === 0 ? 'bg-yellow-500' :
                  index === 1 ? 'bg-gray-500' :
                  'bg-orange-500'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white text-sm sm:text-base">{scorer.name}</h4>
                  <p className="text-xs sm:text-sm text-blue-200">{scorer.team}</p>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-white">{scorer.goals}</div>
                  <div className="text-xs text-blue-200">goles</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 3 Team Goals */}
        <div className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-cyan-500/20 p-4 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 mr-2" />
            Equipos Más Goleadores
          </h3>
          <div className="space-y-4">
            {topTeamGoals.map((teamGoals, index) => (
              <div
                key={teamGoals.team}
                className={`flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl transition-all duration-300 hover:shadow-lg ${
                  index === 0 ? 'bg-gradient-to-r from-cyan-900/50 to-blue-900/30 border border-cyan-400/30 hover:shadow-cyan-400/20' :
                  index === 1 ? 'bg-gradient-to-r from-blue-900/50 to-indigo-900/30 border border-blue-400/30 hover:shadow-blue-400/20' :
                  'bg-gradient-to-r from-purple-900/50 to-indigo-900/30 border border-purple-400/30 hover:shadow-purple-400/20'
                }`}
              >
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base ${
                  index === 0 ? 'bg-cyan-500' :
                  index === 1 ? 'bg-blue-500' :
                  'bg-purple-500'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white text-sm sm:text-base">{teamGoals.team}</h4>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-white">{teamGoals.goals}</div>
                  <div className="text-xs text-blue-200">goles</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScorersSection;