import React, { useState } from 'react';
import { Shield, Map, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'about', label: 'À Propos' },
    { id: 'projects', label: 'Projets & Demos' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setCurrentPage('home')}
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-blue-600 p-0.5 shadow-lg shadow-teal-500/10 transition-all duration-300 group-hover:scale-105 group-hover:shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
                <Shield className="w-5 h-5 text-blue-400 absolute transition-transform duration-500 group-hover:-translate-y-8" />
                <Map className="w-5 h-5 text-emerald-400 absolute translate-y-8 transition-transform duration-500 group-hover:translate-y-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-slate-900/10 to-slate-900/30" />
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300 group-hover:text-emerald-400 transition-colors duration-300">
                AKODEA REGIS
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-950/60 p-1.5 rounded-full border border-slate-800/80">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 relative ${
                    isActive 
                      ? 'text-white shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-blue-500/20 rounded-full border border-emerald-500/30" />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            <a
              href="https://wa.me/2290195523376"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex items-center justify-center p-2 rounded-xl text-emerald-400 hover:text-white hover:bg-emerald-500/10 transition-all duration-300"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.671.149-.197.297-.76.967-.932 1.166-.171.198-.343.223-.639.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.171-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.151-.174.2-.298.3-.497.099-.198.05-.372-.025-.521-.074-.149-.671-1.612-.92-2.206-.242-.579-.487-.5-.671-.51-.171-.008-.372-.01-.572-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.877 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.72 2.006-1.414.248-.695.248-1.29.173-1.414-.074-.123-.273-.198-.571-.347m-5.421 7.192h-.003c-3.228 0-5.548-1.07-7.354-2.899-1.805-1.829-2.812-4.287-2.812-7.384 0-3.096.998-5.553 2.81-7.38 1.814-1.83 4.182-2.84 7.414-2.84 3.232 0 5.55 1.01 7.36 2.84 1.81 1.828 2.81 4.285 2.81 7.381 0 3.097-1 5.555-2.81 7.384-1.81 1.83-4.128 2.9-7.36 2.9m8.413-14.551c-.23-.574-.909-1.001-1.556-1.114-1.356-.253-2.71-.385-4.068-.385-3.65 0-7.256 1.373-9.912 3.959-2.66 2.588-4.178 6.023-4.178 9.673 0 3.65 1.518 7.084 4.18 9.672 2.657 2.587 6.272 3.96 9.908 3.96 3.638 0 7.248-1.372 9.905-3.96 2.66-2.588 4.18-6.022 4.18-9.672 0-1.405-.26-2.87-.769-4.293-.103-.256-.372-.574-.619-.574-.099 0-.198.01-.297.05" />
              </svg>
            </a>
            <a
              href="https://github.com/Regisak"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center p-2 rounded-xl text-white hover:text-white hover:bg-slate-800 transition-all duration-300"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.332-5.466-5.93 0-1.31.47-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.429.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.21.694.825.576 4.77-1.59 8.205-6.087 8.205-11.387 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/regis-akodea-10a696248"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center p-2 rounded-xl text-[#0A66C2] hover:text-white hover:bg-slate-800 transition-all duration-300"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.291c-.966 0-1.75-.792-1.75-1.77 0-.978.784-1.77 1.75-1.77s1.75.792 1.75 1.77c0 .978-.784 1.77-1.75 1.77zm13.5 10.291h-3v-4.5c0-1.072-.02-2.449-1.494-2.449-1.496 0-1.725 1.168-1.725 2.378v4.571h-3v-9h2.881v1.233h.041c.401-.76 1.379-1.561 2.838-1.561 3.036 0 3.6 1.999 3.6 4.599v5.729z" />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-300"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800/90 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-l-4 border-emerald-500 text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 flex flex-col gap-3 items-center">
            <div className="flex gap-3">
              <a
                href="https://wa.me/2290195523376"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center justify-center p-2 rounded-xl text-emerald-400 hover:text-white hover:bg-emerald-500/10 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.671.149-.197.297-.76.967-.932 1.166-.171.198-.343.223-.639.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.171-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.151-.174.2-.298.3-.497.099-.198.05-.372-.025-.521-.074-.149-.671-1.612-.92-2.206-.242-.579-.487-.5-.671-.51-.171-.008-.372-.01-.572-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.877 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.72 2.006-1.414.248-.695.248-1.29.173-1.414-.074-.123-.273-.198-.571-.347m-5.421 7.192h-.003c-3.228 0-5.548-1.07-7.354-2.899-1.805-1.829-2.812-4.287-2.812-7.384 0-3.096.998-5.553 2.81-7.38 1.814-1.83 4.182-2.84 7.414-2.84 3.232 0 5.55 1.01 7.36 2.84 1.81 1.828 2.81 4.285 2.81 7.381 0 3.097-1 5.555-2.81 7.384-1.81 1.83-4.128 2.9-7.36 2.9m8.413-14.551c-.23-.574-.909-1.001-1.556-1.114-1.356-.253-2.71-.385-4.068-.385-3.65 0-7.256 1.373-9.912 3.959-2.66 2.588-4.178 6.023-4.178 9.673 0 3.65 1.518 7.084 4.18 9.672 2.657 2.587 6.272 3.96 9.908 3.96 3.638 0 7.248-1.372 9.905-3.96 2.66-2.588 4.18-6.022 4.18-9.672 0-1.405-.26-2.87-.769-4.293-.103-.256-.372-.574-.619-.574-.099 0-.198.01-.297.05" />
                </svg>
              </a>
              <a
                href="https://github.com/Regisak"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center justify-center p-2 rounded-xl text-white hover:text-white hover:bg-slate-800 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.332-5.466-5.93 0-1.31.47-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.429.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.21.694.825.576 4.77-1.59 8.205-6.087 8.205-11.387 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/regis-akodea-10a696248"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center justify-center p-2 rounded-xl text-[#0A66C2] hover:text-white hover:bg-slate-800 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.291c-.966 0-1.75-.792-1.75-1.77 0-.978.784-1.77 1.75-1.77s1.75.792 1.75 1.77c0 .978-.784 1.77-1.75 1.77zm13.5 10.291h-3v-4.5c0-1.072-.02-2.449-1.494-2.449-1.496 0-1.725 1.168-1.725 2.378v4.571h-3v-9h2.881v1.233h.041c.401-.76 1.379-1.561 2.838-1.561 3.036 0 3.6 1.999 3.6 4.599v5.729z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
