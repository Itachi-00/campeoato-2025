import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Shield, Users } from 'lucide-react';

interface Team {
  id: string;
  name: string;
  logo?: string;
  players: number;
  coach: string;
}

interface TeamsSectionProps {
  category: string;
  gender: string;
}

const TeamsSection: React.FC<TeamsSectionProps> = ({ category, gender }) => {
  const navigate = useNavigate();
  const { category: urlCategory, gender: urlGender } = useParams();

  // Mock data - replace with real data
  const teams: Team[] = [
    {
      id: 'aguilas-fc',
      name: 'Águilas FC',
      players: 18,
      coach: 'Roberto Martinez',
    },
    {
      id: 'leones-united',
      name: 'Leones United',
      players: 20,
      coach: 'Carlos Hernández',
    },
    {
      id: 'tigres-sc',
      name: 'Tigres SC',
      players: 19,
      coach: 'Miguel Torres',
    },
    {
      id: 'pumas-cf',
      name: 'Pumas CF',
      players: 17,
      coach: 'Diego Morales',
    },
    {
      id: 'halcones-fc',
      name: 'Halcones FC',
      players: 16,
      coach: 'Fernando López',
    },
    {
      id: 'lobos-fc',
      name: 'Lobos FC',
      players: 18,
      coach: 'Antonio Ruiz',
    },
    {
      id: 'condores-fc',
      name: 'Cóndores FC',
      players: 15,
      coach: 'Pedro Sánchez',
    },
    {
      id: 'jaguares-sc',
      name: 'Jaguares SC',
      players: 17,
      coach: 'Luis García',
    },
  ];

  const handleTeamClick = (teamId: string) => {
    navigate(`/tournament/${urlCategory}/${urlGender}/team/${teamId}`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">EQUIPOS PARTICIPANTES</h2>
        <p className="text-blue-200 text-sm sm:text-base">Haz clic en el escudo de cualquier equipo para ver su galería de jugadores</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {teams.map((team) => (
          <div
            key={team.id}
            onClick={() => handleTeamClick(team.id)}
            className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/20 group"
          >
            <div className="mb-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/30 group-hover:from-cyan-400 group-hover:to-blue-500 transition-all duration-300">
                <Shield className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
              </div>
            </div>
            
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
              {team.name}
            </h3>
            
            <div className="space-y-2 text-xs sm:text-sm text-blue-200">
              <div className="flex items-center justify-center space-x-2">
                <Users className="w-4 h-4" />
                <span>{team.players} jugadores</span>
              </div>
              <div>
                <span className="font-medium">DT:</span> {team.coach}
              </div>
            </div>

            <div className="mt-4">
              <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/30 text-cyan-300 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-cyan-500/20 group-hover:from-cyan-800/50 group-hover:to-blue-800/30 group-hover:text-cyan-200 transition-all duration-300">
                Ver Plantilla →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamsSection;