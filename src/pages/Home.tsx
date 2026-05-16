import React, { useState, useEffect } from 'react';
import { Shield, Map, Code, ArrowRight, Terminal, CheckCircle, Award, Globe, Play, Download } from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  const [terminalStep, setTerminalStep] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  const terminalSequence = [
    { cmd: 'nmap -sV -O -p- profile.regis.akodea', wait: 1000 },
    { log: 'Starting Nmap 9.00 ( https://nmap.org ) at ' + new Date().toLocaleString(), wait: 800 },
    { log: 'Initiating Ping Scan at 192.168.1.97...', wait: 800 },
    { log: 'Host is up (0.00021s latency).', wait: 500 },
    { log: 'Scanning 65535 ports on profile.regis.akodea...', wait: 1200 },
    { log: 'PORT      STATE SERVICE    VERSION', wait: 200 },
    { log: '22/tcp    open  ssh        OpenSSH 8.9p1 (Security-SSRI-Benin)', wait: 400 },
    { log: '80/tcp    open  http       Next.js / Laravel Fullstack API', wait: 400 },
    { log: '443/tcp   open  ssl/http   React/Tailwind App (EcoMap Benin)', wait: 400 },
    { log: '5353/tcp  open  mdns       Cisco WAN OSPF v2 protocol', wait: 400 },
    { log: 'Device type: Expert Fullstack, Security & Geography', wait: 600 },
    { log: 'Running: Benin SSRI Academic Engine + Environmental Geographer', wait: 600 },
    { log: 'OS details: CCNA 1-2-3 Certified Network Administrator (Abomey-Calavi)', wait: 600 },
    { log: 'Scan completed: 1 IP address (1 host up) scanned in 5.32 seconds.', wait: 500 }
  ];

  useEffect(() => {
    if (terminalStep < terminalSequence.length) {
      const item = terminalSequence[terminalStep];
      const timeout = setTimeout(() => {
        if ('cmd' in item) {
          setTerminalLogs(prev => [...prev, `> ${item.cmd}`]);
        } else if ('log' in item) {
          setTerminalLogs(prev => [...prev, item.log]);
        }
        setTerminalStep(prev => prev + 1);
      }, item.wait);
      return () => clearTimeout(timeout);
    }
  }, [terminalStep]);

  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 lg:pt-28 pb-16 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/15 via-slate-950 to-slate-950 border-b border-slate-900">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-40 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Intro */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/15 to-blue-500/15 border border-emerald-500/20 shadow-lg">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                  Ouvert aux opportunités & stages
                </span>
              </div>

              <h1 className="space-y-2">
                <div className="text-4xl sm:text-5xl font-black tracking-tight leading-tight text-white">
                  AKODEA Regis
                </div>
                <span className="text-base sm:text-lg font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 whitespace-nowrap">
                  Sécurité Informatique & Développeur Fullstack Junior
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl text-justify">
                Étudiant en 2ème année de <strong>Sécurité des Systèmes et Réseau Informatique (SSRI)</strong> au Bénin et titulaire d'une <strong>Licence en Géographie de l'Environnement</strong>. Je fusionne la robustesse des réseaux sécurisés avec la puissance du développement fullstack et de la cartographie numérique.
              </p>

              {/* Skills Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center space-x-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-200">Cisco & Nmap</div>
                    <div className="text-[10px] text-slate-500">CCNA 1, 2, 3</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                  <Code className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-200">Laravel & Next.js</div>
                    <div className="text-[10px] text-slate-500">Fullstack Web</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60 col-span-2 sm:col-span-1">
                  <Map className="w-5 h-5 text-teal-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-200">Géographie</div>
                    <div className="text-[10px] text-slate-500">Cartographie & Climat</div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setCurrentPage('projects')}
                  className="group flex items-center space-x-2 px-6 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500 via-teal-600 to-blue-600 text-white shadow-xl shadow-teal-500/10 hover:shadow-teal-500/20 hover:scale-[1.02] transition-all duration-300"
                >
                  <span>Explorer Mes Projets</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="flex items-center space-x-2 px-6 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider bg-slate-900 text-slate-200 border border-slate-800 hover:bg-slate-800 hover:text-white hover:border-slate-700 transition-all duration-300"
                >
                  <span>Nous Contacter</span>
                </button>
                <a
                  href="/CV_Dossou_Ahossomon_Regis_AKODEA.pdf"
                  download="cv_Akodea_Regis.pdf"
                  className="flex items-center space-x-2 px-6 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  <span>Voir mon CV</span>
                </a>
              </div>
            </div>

            {/* Terminal Scan Simulation */}
            <div className="lg:col-span-5">
              <div className="w-full bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
                {/* Terminal Header */}
                <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-slate-900">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400 flex items-center space-x-1.5">
                    <Terminal className="w-3.5 h-3.5 text-emerald-500" />
                    <span>console-sec@regis-akodea ~ </span>
                  </span>
                  <span className="w-4" />
                </div>
                {/* Terminal Content */}
                <div className="p-5 font-mono text-xs text-left h-72 sm:h-80 overflow-y-auto bg-slate-950 space-y-1.5 scrollbar-thin scrollbar-thumb-slate-800">
                  {terminalLogs.map((log, index) => (
                    <p key={index} className={
                      log.startsWith('>') ? 'text-emerald-400 font-bold' :
                      log.includes('open') ? 'text-blue-400' :
                      log.includes('Scan completed') ? 'text-emerald-300 font-bold pt-2 border-t border-slate-900/50' :
                      log.includes('CCNA') ? 'text-yellow-400 font-semibold' : 'text-slate-300'
                    }>
                      {log}
                    </p>
                  ))}
                  {terminalStep < terminalSequence.length && (
                    <span className="inline-block w-1.5 h-4 bg-emerald-500 animate-pulse ml-1" />
                  )}
                  {terminalStep >= terminalSequence.length && (
                    <div className="mt-4 pt-4 border-t border-slate-900 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500">Scan réussi avec succès</span>
                      <button 
                        onClick={() => {
                          setTerminalStep(0);
                          setTerminalLogs([]);
                        }} 
                        className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-[10px] font-bold transition-all"
                      >
                        Relancer le scan
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Key Metrics / Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-300">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/15 transition-all duration-500" />
            <Award className="w-8 h-8 text-emerald-400 mb-3" />
            <div className="text-3xl font-black text-white mb-1">CCNA 1, 2, 3</div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-400">Administration Réseau</div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">Routage statique, OSPF, commutation LAN, VPN, VLANs, ACLs et configurations CISCO.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all duration-300">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/15 transition-all duration-500" />
            <Shield className="w-8 h-8 text-blue-400 mb-3" />
            <div className="text-3xl font-black text-white mb-1">Nmap & Securité</div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-400">Scanner & Audit</div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">Audit de ports, scripts NSE, détection de vulnérabilités et renforcement de réseaux d'entreprise.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden group hover:border-teal-500/30 transition-all duration-300">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-teal-500/5 rounded-full blur-xl group-hover:bg-teal-500/15 transition-all duration-500" />
            <Code className="w-8 h-8 text-teal-400 mb-3" />
            <div className="text-3xl font-black text-white mb-1">Laravel / Next.js</div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-400">Développement Fullstack</div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">APIs RESTful robustes en Laravel et applications ultra-rapides orientées SSR avec Next.js.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all duration-300">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/15 transition-all duration-500" />
            <Globe className="w-8 h-8 text-purple-400 mb-3" />
            <div className="text-3xl font-black text-white mb-1">Environnement</div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-400">Géographie & Climat</div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">Cartographie numérique (SIG), climatologie appliquée et gestion hydrographique territoriale.</p>
          </div>

        </div>
      </section>

      {/* Interactive Demos Showcase (Summary) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Démos Techniques Interactives
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Découvrez des applications réelles et fonctionnelles directement intégrées au portfolio pour tester mes compétences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Demo 1: Network Scanner */}
          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500/30 transition-all duration-300 group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">01</div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Cybersécurité
                </span>
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-blue-400 transition-colors">
                Scanner de Réseau Intelligent
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Un module interactif simulant un scan Nmap. Entrez une adresse IP locale, configurez le scan (TCP, UDP, Ping, OS) et obtenez un rapport de sécurité détaillé avec recommandations de remédiation.
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('projects')}
              className="mt-6 flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950 hover:bg-blue-600 hover:text-white text-slate-400 border border-slate-800 hover:border-blue-500/40 transition-all duration-300"
            >
              <span>Lancer le Scanner</span>
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

          {/* Demo 2: WAN Simulator */}
          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300 group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">02</div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Réseau WAN
                </span>
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-emerald-400 transition-colors">
                Simulateur WAN Double LAN
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Une interface graphique interactive reproduisant un environnement Cisco Packet Tracer. Connectez les LANs d'Abomey-Calavi et Cotonou via un WAN, modifiez les protocoles de routage, configurez le pare-feu et testez les pings en temps réel avec des animations de paquets.
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('projects')}
              className="mt-6 flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950 hover:bg-emerald-600 hover:text-slate-950 text-slate-400 border border-slate-800 hover:border-emerald-500/40 transition-all duration-300"
            >
              <span>Simuler le Réseau</span>
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

          {/* Demo 3: EcoMap Benin */}
          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-500/30 transition-all duration-300 group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold">03</div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  Fullstack & Géo
                </span>
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-teal-400 transition-colors">
                EcoMap Bénin
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Une plateforme cartographique et environnementale d'avant-garde intégrant des bases en climatologie, hydrographie et cartographie. Visualisez la carte interactive du Bénin avec des graphiques de climat et d'hydrographie, et explorez les modélisations de base de données Laravel/NextJS correspondantes.
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('projects')}
              className="mt-6 flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950 hover:bg-teal-600 hover:text-slate-950 text-slate-400 border border-slate-800 hover:border-teal-500/40 transition-all duration-300"
            >
              <span>Ouvrir EcoMap</span>
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

        </div>
      </section>

      {/* Dual Profile Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Notre Philosophie</span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                L'intersection unique de la Géographie Environnementale du développement web et de la Cybersécurité
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Pourquoi allier la géographie et l'informatique de sécurité ? À l'ère du numérique, les infrastructures environnementales (stations météo, barrages hydrographiques, réseaux de capteurs de pollution) sont connectées à l'Internet des Objets (IoT). Elles ont un besoin crucial de cybersécurité. 
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Ma formation en Sécurité des Systèmes & Réseaux Informatiques me permet de sécuriser ces infrastructures stratégiques, tandis que ma formation en Géographie de l'Environnement me confère la compréhension profonde des phénomènes (climat, cours d'eau, topographie) que ces capteurs mesurent. En tant que Développeur Fullstack junior, je conçois des solutions web  (comme des dashboards en Next.js ou Laravel) pour exploiter, cartographier et protéger ces données critiques.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-6 pt-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold text-slate-300">Routage & Securité IoT</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-teal-400" />
                  <span className="text-xs font-bold text-slate-300">SIG & Cartographie Web</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-bold text-slate-300">Protection des Données</span>
                </div>
              </div>
            </div>

            {/* Call Out Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 flex items-center justify-center">
                {/* Orbit circles */}
                <div className="absolute inset-0 rounded-full border border-slate-800/80 animate-spin" style={{ animationDuration: '20s' }} />
                <div className="absolute inset-6 rounded-full border border-emerald-500/10 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                <div className="absolute inset-12 rounded-full border border-blue-500/10 animate-spin" style={{ animationDuration: '10s' }} />
                
                {/* Center Globe/Shield logo */}
                <div className="w-28 h-28 rounded-full bg-slate-950 border border-slate-800 flex flex-col items-center justify-center shadow-2xl shadow-teal-500/10">
                  <div className="flex space-x-1 mb-1">
                    <Shield className="w-6 h-6 text-blue-400" />
                    <Map className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">BENIN</span>
                </div>

                {/* Tech Badges floating around */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-semibold text-slate-300 shadow-md">
                  Laravel
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-semibold text-slate-300 shadow-md">
                  Next.js
                </div>
                <div className="absolute left-2 top-1/2 -translate-y-1/2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-semibold text-slate-300 shadow-md">
                  CCNA
                </div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-semibold text-slate-300 shadow-md">
                  Nmap
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600/10 to-blue-600/10 border border-emerald-500/20 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between text-left gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Un projet que vous vouliez en parler ?</h3>
            <p className="text-xs text-slate-400 mt-1">Disponible immédiatement pour des projets professionnels, alternance ou stage.</p>
          </div>
          <div className="flex items-center space-x-4 shrink-0">
            <a
              href="https://wa.me/2290195523376"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all duration-300 shadow-lg shadow-emerald-500/15"
            >
              WhatsApp direct
            </a>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 transition-all duration-300"
            >
              Nous Contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
