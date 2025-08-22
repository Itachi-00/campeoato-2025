import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Users, Zap, Target } from 'lucide-react';

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const handleGenderSelect = (gender: string) => {
    if (selectedCategory) {
      navigate(`/tournament/${selectedCategory.toLowerCase()}/${gender.toLowerCase()}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-cyan-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>
      
      <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-blue-500/20 p-6 sm:p-12 max-w-2xl w-full relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur-lg opacity-50 animate-pulse"></div>
            <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-cyan-400 mx-auto relative z-10" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent mb-4 tracking-wider">
            BLUE LOCK 2025
          </h1>
          <p className="text-blue-200 text-base sm:text-lg font-medium">Selecciona tu categoría y división</p>
          <div className="mt-4 h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        {!selectedCategory ? (
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-center text-white mb-6 sm:mb-8">
              Selecciona la Categoría
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <button
                onClick={() => handleCategorySelect('Primary')}
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-blue-400/30 transition-all duration-300 transform hover:scale-105 hover:shadow-blue-500/25 hover:shadow-2xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="text-center relative z-10">
                  <Zap className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-cyan-300" />
                  <span className="text-lg sm:text-2xl font-bold tracking-wide">PRIMARIA</span>
                </div>
              </button>
              <button
                onClick={() => handleCategorySelect('Secondary')}
                className="bg-gradient-to-r from-indigo-600 to-purple-500 hover:from-indigo-700 hover:to-purple-600 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-indigo-400/30 transition-all duration-300 transform hover:scale-105 hover:shadow-indigo-500/25 hover:shadow-2xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="text-center relative z-10">
                  <Target className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-purple-300" />
                  <span className="text-lg sm:text-2xl font-bold tracking-wide">SECUNDARIA</span>
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                Categoría: {selectedCategory}
              </h2>
              <p className="text-blue-200">Selecciona la División</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <button
                onClick={() => handleGenderSelect('Male')}
                className="bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-600 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-cyan-400/30 transition-all duration-300 transform hover:scale-105 hover:shadow-cyan-500/25 hover:shadow-2xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="text-center relative z-10">
                  <Users className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-cyan-300" />
                  <span className="text-lg sm:text-2xl font-bold tracking-wide">MASCULINO</span>
                </div>
              </button>
              <button
                onClick={() => handleGenderSelect('Female')}
                className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-purple-400/30 transition-all duration-300 transform hover:scale-105 hover:shadow-purple-500/25 hover:shadow-2xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="text-center relative z-10">
                  <Users className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-pink-300" />
                  <span className="text-lg sm:text-2xl font-bold tracking-wide">FEMENINO</span>
                </div>
              </button>
            </div>
            <div className="text-center mt-6 sm:mt-8">
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-blue-300 hover:text-cyan-300 transition-colors duration-300 font-medium"
              >
                ← Regresar a Categorías
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;