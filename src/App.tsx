/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Trash2, Search, Loader2 } from 'lucide-react';
import * as motion from 'motion/react-client';
import { useState } from 'react';

export default function App() {
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const actions = [
    { title: 'Escaneamento Completo', description: 'Varredura de segurança profunda.', icon: Shield, endpoint: '/api/scan' },
    { title: 'Limpeza de Arquivos', description: 'Remover arquivos desnecessários.', icon: Trash2, endpoint: '/api/clean' },
    { title: 'Reparo de Atalhos', description: 'Restaurar arquivos ocultos.', icon: Search, endpoint: '/api/repair' },
    { title: 'Limpar Temp', description: 'Limpar arquivos temporários (temp).', icon: Trash2, endpoint: '/api/clean-temp' },
    { title: 'Limpar %Temp%', description: 'Limpar arquivos temporários (%temp%).', icon: Trash2, endpoint: '/api/clean-percent-temp' },
  ];

  const handleAction = async (endpoint: string, title: string) => {
    setLoading(title);
    setMessage(null);
    try {
      const response = await fetch(endpoint, { method: 'POST' });
      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('Erro ao executar ação.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-slate-200 font-sans relative overflow-hidden">
      {/* Background neon accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(34,197,94,0.08),_transparent_60%)] pointer-events-none"></div>

      <nav className="relative z-10 p-6 border-b border-white/5 bg-[#080808]/70 backdrop-blur-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/ghost_white.png" alt="Ghost White" className="w-10 h-10 rounded-full border border-green-500/20" />
          <h1 className="text-xl font-black tracking-tighter text-white uppercase text-green-500">Cyber Virus</h1>
        </div>
        <div className="flex gap-8 text-xs uppercase tracking-widest text-slate-500 font-bold">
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
            className="mb-16 flex items-center gap-8"
          >
            <img src="/ghost_white.png" alt="Ghost White" className="w-20 h-20 rounded-2xl border border-green-500/10 shadow-2xl" />
            <div>
              <h2 className="text-5xl font-extrabold tracking-tighter text-white mb-2">Painel de Controle</h2>
              <p className="text-slate-500 text-lg">Proteção e otimização de sistema ativa.</p>
            </div>
          </motion.div>

          {message && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-8 p-4 bg-green-900/20 border border-green-500/30 text-green-400 rounded-xl"
            >
              {message}
            </motion.div>
          )}

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {actions.map((f) => {
              const Icon = f.icon;
              const isLoading = loading === f.title;
              return (
                <div
                  key={f.title}
                  className={`group relative bg-[#0d0d0d] border border-white/5 rounded-3xl p-10 text-left transition-all duration-300 ${isLoading ? 'border-green-500/30' : ''}`}
                >
                  <div className="mb-8 inline-block p-4 rounded-2xl bg-[#1a1a1a] text-green-400">
                    {isLoading ? <Loader2 size={32} className="animate-spin" /> : <Icon size={32} />}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">{f.description}</p>
                  
                  <button
                    disabled={!!loading}
                    onClick={() => handleAction(f.endpoint, f.title)}
                    className="w-full bg-[#1a1a1a] text-xs font-bold text-slate-300 uppercase py-3 rounded-xl hover:bg-green-600 hover:text-white transition-all duration-300 disabled:opacity-50"
                  >
                    {isLoading ? 'EXECUTANDO...' : 'Iniciar Procedimento'}
                  </button>

                  {isLoading && (
                    <div className="absolute bottom-0 left-0 h-1 bg-green-500 rounded-b-3xl">
                      <motion.div 
                        className="h-full bg-green-400"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "linear" }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>
      </main>
      
      <footer className="relative z-10 p-8 border-t border-white/5 text-center text-[10px] text-slate-800 uppercase tracking-widest font-bold">
        <p>&copy; 2026 Cyber Virus - Ferramenta de Otimização | Criador: MAGNO THIAGO (CYBER GHOST WHITE)</p>
      </footer>
    </div>
  );
}
