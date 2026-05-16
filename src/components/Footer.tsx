import React from 'react';
import { Shield, Mail, Phone, Compass } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand & Profile brief */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 via-teal-600 to-blue-600 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <span className="text-lg font-bold tracking-wide text-white">AKODEA REGIS</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Étudiant en Sécurité des Systèmes & Réseaux Informatiques (SSRI) avec une Licence professionnelle en Géographie de l'Environnement. 
              Développeur Fullstack junior combinant ingénierie réseau, cybersécurité et cartographie environnementale.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Abomey-Calavi, Bénin
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                CCNA 1, 2, 3 Certified
              </span>
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => setCurrentPage('home')} 
                  className="hover:text-emerald-400 hover:translate-x-1 transition-all duration-300"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('about')} 
                  className="hover:text-emerald-400 hover:translate-x-1 transition-all duration-300"
                >
                  À Propos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('projects')} 
                  className="hover:text-emerald-400 hover:translate-x-1 transition-all duration-300"
                >
                  Projets & Démo
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('contact')} 
                  className="hover:text-emerald-400 hover:translate-x-1 transition-all duration-300"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact channels */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">
              Coordonnées
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">WhatsApp / Tel</div>
                  <a 
                    href="https://wa.me/2290195523376" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-emerald-400 font-semibold transition-colors"
                  >
                    +229 01 95 52 33 76
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">E-mail</div>
                  <a 
                    href="mailto:regisakodea97@gmail.com" 
                    className="hover:text-blue-400 font-semibold transition-colors break-all"
                  >
                    regisakodea97@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Compass className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Résidence</div>
                  <span className="text-slate-300">Abomey-Calavi, Bénin</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom border and copyright */}
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AKODEA Regis. Tous droits réservés.</p>
          <p className="mt-2 sm:mt-0 flex items-center space-x-1.5">
            <span>Développé avec</span>
            <span className="text-red-500">♥</span>
            <span>en Laravel, Next.js & React (Vite + Tailwind v4)</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
