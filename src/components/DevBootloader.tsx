import React from 'react';
import { motion } from 'framer-motion';
import { Database, Smartphone, Sparkles, Terminal } from 'lucide-react';

export default function DevBootloader() {
  const handleSelectMode = (mode: 'server' | 'outlet') => {
    if (window.electron && window.electron.relaunchWithMode) {
      window.electron.relaunchWithMode(mode);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-bold mb-6"
          >
            <Terminal className="w-4 h-4" />
            DEVELOPER BOOTLOADER
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-black text-white mb-4 tracking-tight"
          >
            Select Instance Mode
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            Choose how you want to run this development instance.
            Each mode uses a dedicated storage directory for isolated testing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Server Card */}
          <motion.button
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => handleSelectMode('server')}
            className="group relative p-8 bg-white/5 border border-white/10 rounded-[2rem] text-left hover:bg-blue-600/10 hover:border-blue-500/50 transition-all duration-500"
          >
            <div className="absolute top-6 right-8 text-blue-500/20 group-hover:text-blue-500/40 transition-colors">
              <Database className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Main Server (Hub)</h3>
              <p className="text-slate-400 leading-relaxed">
                Start as the central orchestration node. Handles outlet management, master catalog, and automated backups.
              </p>
              <div className="mt-8 flex items-center gap-2 text-blue-400 font-bold text-sm">
                LAUNCH SERVER <Sparkles className="w-4 h-4" />
              </div>
            </div>
          </motion.button>

          {/* Outlet Card */}
          <motion.button
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            onClick={() => handleSelectMode('outlet')}
            className="group relative p-8 bg-white/5 border border-white/10 rounded-[2rem] text-left hover:bg-purple-600/10 hover:border-purple-500/50 transition-all duration-500"
          >
            <div className="absolute top-6 right-8 text-purple-500/20 group-hover:text-purple-500/40 transition-colors">
              <Smartphone className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Outlet Terminal</h3>
              <p className="text-slate-400 leading-relaxed">
                Start as a cashier terminal. Focuses on sales execution with restricted administrative access.
              </p>
              <div className="mt-8 flex items-center gap-2 text-purple-400 font-bold text-sm">
                LAUNCH OUTLET <Sparkles className="w-4 h-4" />
              </div>
            </div>
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 text-xs font-mono">
            COMMAND: electron . --mode=[choice] --port=[auto]
          </p>
        </motion.div>
      </div>
    </div>
  );
}
