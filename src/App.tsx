/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Trash2, Search } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function App() {
  const actions = [
    { title: 'Escaneamento Completo', description: 'Varredura de segurança profunda.', icon: Shield },
    { title: 'Limpeza de Arquivos', description: 'Remover arquivos desnecessários.', icon: Trash2 },
    { title: 'Reparo de Atalhos', description: 'Restaurar arquivos ocultos.', icon: Search },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans relative overflow-hidden">
      {/* Background neon accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_rgba(34,197,94,0.15),_transparent_70%)] pointer-events-none"></div>

      <nav className="relative z-10 p-6 border-b border-white/10 bg-[#050505]/50 backdrop-blur-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/ghost_white.png" alt="Ghost White" className="w-10 h-10 rounded-full border border-green-500/30" />
          <h1 className="text-xl font-black tracking-tighter text-white uppercase text-green-500">Cyber Virus</h1>
        </div>
        <div className="flex gap-8 text-xs uppercase tracking-widest text-slate-400 font-bold">
          <a href="#" className="hover:text-green-400 transition-colors">Scanner</a>
          <a href="#" className="hover:text-green-400 transition-colors">Otimização</a>
          <a href="#" className="hover:text-green-400 transition-colors">Ferramentas</a>
        </div>
      </nav>
      
      <main className="relative z-10 flex-grow p-8 md:p-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 flex items-center gap-8"
          >
            <img src="/ghost_white.png" alt="Ghost White" className="w-24 h-24 rounded-2xl border border-green-500/20 shadow-2xl shadow-green-900/20" />
            <div>
              <h2 className="text-5xl font-extrabold tracking-tighter text-white mb-2">Painel de Controle</h2>
              <p className="text-slate-500 text-lg">Proteção e otimização de sistema ativa.</p>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {actions.map((f) => {
              const Icon = f.icon;
              return (
                <motion.button
                  key={f.title}
                  variants={{
                    hidden: { opacity: 0, scale: 0.95 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 text-left transition-all duration-500 hover:border-green-500/50 hover:bg-[#111] hover:shadow-2xl hover:shadow-green-900/20"
                >
                  <div className="mb-8 inline-block p-4 rounded-2xl bg-[#151515] text-green-400 group-hover:bg-green-900/30 transition-colors">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.description}</p>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </main>
      
      <footer className="relative z-10 p-8 border-t border-white/5 text-center text-[10px] text-slate-700 uppercase tracking-widest font-bold">
        <p>&copy; 2026 Cyber Virus - Ferramenta de Otimização | Criador: MAGNO THIAGO (CYBER GHOST WHITE)</p>
      </footer>
    </div>
  );
}
