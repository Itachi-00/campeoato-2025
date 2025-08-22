import React from 'react';
import { Trophy, Award } from 'lucide-react';

interface Team {
  position: number;
  name: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

interface PositionsSectionProps {
  category: string;
  gender: string;
}

const PositionsSection: React.FC<PositionsSectionProps> = ({ category, gender }) => {
  // Mock data - replace with real data
  const teams: Team[] = [
    {
      position: 1,
      name: 'Águilas FC',
      played: 8,
      wins: 6,
      draws: 2,
      losses: 0,
      goalsFor: 18,
      goalsAgainst: 4,
      goalDifference: 14,
      points: 20,
    },
    {
      position: 2,
      name: 'Leones United',
      played: 8,
      wins: 5,
      draws: 2,
      losses: 1,
      goalsFor: 15,
      goalsAgainst: 8,
      goalDifference: 7,
      points: 17,
    },
    {
      position: 3,
      name: 'Tigres SC',
      played: 8,
      wins: 4,
      draws: 3,
      losses: 1,
      goalsFor: 12,
      goalsAgainst: 7,
      goalDifference: 5,
      points: 15,
    },
    {
      position: 4,
      name: 'Pumas CF',
      played: 8,
      wins: 4,
      draws: 1,
      losses: 3,
      goalsFor: 11,
      goalsAgainst: 10,
      goalDifference: 1,
      points: 13,
    },
    {
      position: 5,
      name: 'Halcones FC',
      played: 8,
      wins: 3,
      draws: 2,
      losses: 3,
      goalsFor: 9,
      goalsAgainst: 11,
      goalDifference: -2,
      points: 11,
    },
    {
      position: 6,
      name: 'Lobos FC',
      played: 8,
      wins: 2,
      draws: 1,
      losses: 5,
      goalsFor: 8,
      goalsAgainst: 15,
      goalDifference: -7,
      points: 7,
    },
    {
      position: 7,
      name: 'Cóndores FC',
      played: 8,
      wins: 1,
      draws: 2,
      losses: 5,
      goalsFor: 6,
      goalsAgainst: 16,
      goalDifference: -10,
      points: 5,
    },
    {
      position: 8,
      name: 'Jaguares SC',
      played: 8,
      wins: 1,
      draws: 1,
      losses: 6,
      goalsFor: 5,
      goalsAgainst: 13,
      goalDifference: -8,
      points: 4,
    },
  ];

  const getPositionColor = (position: number) => {
    if (position === 1) return 'bg-gradient-to-r from-yellow-500 to-amber-400';
    if (position <= 3) return 'bg-gradient-to-r from-cyan-500 to-blue-400';
    if (position <= 6) return 'bg-gradient-to-r from-blue-500 to-indigo-400';
    return 'bg-gradient-to-r from-red-500 to-pink-400';
  };

  const getPositionIcon = (position: number) => {
    if (position === 1) return <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-900" />;
    if (position <= 3) return <Award className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-900" />;
    return null;
  };

  return (
    <div className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">
        TABLA DE POSICIONES
      </h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-t-xl">
              <th className="text-left p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">Pos</th>
              <th className="text-left p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">Equipo</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">PJ</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">G</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">E</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">P</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">GF</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">GC</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">DG</th>
              <th className="text-center p-2 sm:p-4 font-bold text-cyan-300 text-xs sm:text-sm">Pts</th>
            </tr>
          </thead>
          <tbody className="space-y-2">
            {teams.map((team, index) => (
              <tr
                key={team.name}
                className={`${getPositionColor(team.position)} transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 ${
                  index < teams.length - 1 ? 'border-b border-white' : ''
                }`}
              >
                <td className="p-2 sm:p-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm sm:text-base">{team.position}</span>
                    {getPositionIcon(team.position)}
                  </div>
                </td>
                <td className="p-2 sm:p-4">
                  <span className="font-semibold text-white text-xs sm:text-base">{team.name}</span>
                </td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">{team.played}</td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">{team.wins}</td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">{team.draws}</td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">{team.losses}</td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">{team.goalsFor}</td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">{team.goalsAgainst}</td>
                <td className="text-center p-2 sm:p-4 text-white font-medium text-xs sm:text-base">
                  {team.goalDifference > 0 ? '+' : ''}{team.goalDifference}
                </td>
                <td className="text-center p-2 sm:p-4">
                  <span className="bg-white text-black font-bold px-2 sm:px-3 py-1 rounded-full text-xs sm:text-base">
                    {team.points}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 text-xs sm:text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-yellow-500 to-amber-400 rounded"></div>
          <span className="text-blue-200">Campeón</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-cyan-500 to-blue-400 rounded"></div>
          <span className="text-blue-200">Clasificación</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-blue-500 to-indigo-400 rounded"></div>
          <span className="text-blue-200">Zona Media</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-red-500 to-pink-400 rounded"></div>
          <span className="text-blue-200">Descenso</span>
        </div>
      </div>
    </div>
  );
};

export default PositionsSection;