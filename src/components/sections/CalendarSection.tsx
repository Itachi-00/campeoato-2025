import React from 'react';
import { Clock, MapPin, Trophy } from 'lucide-react';

interface Match {
  id: number;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  homeScore?: number;
  awayScore?: number;
  played: boolean;
}

interface CalendarSectionProps {
  category: string;
  gender: string;
}

const CalendarSection: React.FC<CalendarSectionProps> = ({ category, gender }) => {
  // Mock data - replace with real data
  const matches: Match[] = [
    {
      id: 1,
      date: '2025-02-15',
      time: '15:00',
      homeTeam: 'Águilas FC',
      awayTeam: 'Leones United',
      venue: 'Estadio Central',
      played: false,
    },
    {
      id: 2,
      date: '2025-02-16',
      time: '17:00',
      homeTeam: 'Tigres SC',
      awayTeam: 'Halcones FC',
      venue: 'Campo Norte',
      played: false,
    },
    {
      id: 3,
      date: '2025-02-10',
      time: '16:00',
      homeTeam: 'Pumas CF',
      awayTeam: 'Lobos FC',
      venue: 'Estadio Sur',
      homeScore: 2,
      awayScore: 1,
      played: true,
    },
    {
      id: 4,
      date: '2025-02-08',
      time: '14:30',
      homeTeam: 'Cóndores FC',
      awayTeam: 'Jaguares SC',
      venue: 'Campo Este',
      homeScore: 0,
      awayScore: 3,
      played: true,
    },
  ];

  const upcomingMatches = matches.filter(match => !match.played);
  const playedMatches = matches.filter(match => match.played);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Upcoming Matches */}
        <div className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 mr-2" />
            Próximos Partidos
          </h2>
          <div className="space-y-4">
            {upcomingMatches.map((match) => (
              <div
                key={match.id}
                className="bg-gradient-to-r from-blue-900/50 to-cyan-900/30 rounded-xl p-4 border-l-4 border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="text-xs sm:text-sm text-blue-200">
                    {new Date(match.date).toLocaleDateString('es-ES', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-cyan-400">{match.time}</div>
                </div>
                <div className="text-center py-2">
                  <div className="text-sm sm:text-lg font-bold text-white">
                    {match.homeTeam} vs {match.awayTeam}
                  </div>
                </div>
                <div className="flex items-center text-xs sm:text-sm text-blue-300 mt-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {match.venue}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Played Matches */}
        <div className="bg-slate-800/95 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-500/20 p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 mr-2" />
            Resultados
          </h2>
          <div className="space-y-4">
            {playedMatches.map((match) => (
              <div
                key={match.id}
                className="bg-gradient-to-r from-purple-900/50 to-indigo-900/30 rounded-xl p-4 border-l-4 border-purple-400 hover:shadow-lg hover:shadow-purple-400/20 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="text-xs sm:text-sm text-blue-200">
                    {new Date(match.date).toLocaleDateString('es-ES', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="text-xs sm:text-sm text-blue-200">{match.time}</div>
                </div>
                <div className="text-center py-2">
                  <div className="text-sm sm:text-lg font-bold text-white flex items-center justify-center space-x-2 sm:space-x-4">
                    <span>{match.homeTeam}</span>
                    <span className="text-lg sm:text-2xl text-purple-400 font-black">
                      {match.homeScore} - {match.awayScore}
                    </span>
                    <span>{match.awayTeam}</span>
                  </div>
                </div>
                <div className="flex items-center justify-center text-xs sm:text-sm text-blue-300 mt-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {match.venue}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarSection;