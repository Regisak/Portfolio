import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare, CheckCircle, ShieldAlert, Calendar } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'none' | 'success' | 'error'>('none');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('none');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="space-y-12 pb-20 animate-fade-in text-left">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="border-b border-slate-850 pb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Contactez-moi
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Entrons en contact ! Que ce soit pour un projet, une collaboration académique, une offre de stage ou d'emploi.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Coordonnées / Direct Links */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Fast channels */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />
            
            <h3 className="text-base font-bold text-white">Coordonnées Directes</h3>

            <div className="space-y-4 text-xs">
              
              {/* Whatsapp Card */}
              <a
                href="https://wa.me/2290195523376"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-3.5 bg-slate-950/60 border border-slate-850 p-4 rounded-xl hover:border-emerald-500/40 hover:bg-slate-900/20 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-slate-400 font-bold">WhatsApp Direct</div>
                  <div className="font-mono text-[13px] text-emerald-400 font-bold">+229 01 95 52 33 76</div>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Cliquez pour démarrer une conversation WhatsApp instantanée.</p>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:regisakodea97@gmail.com"
                className="flex items-start space-x-3.5 bg-slate-950/60 border border-slate-850 p-4 rounded-xl hover:border-blue-500/40 hover:bg-slate-900/20 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-slate-400 font-bold">Adresse E-mail</div>
                  <div className="font-mono text-[13px] text-blue-400 font-bold break-all">regisakodea97@gmail.com</div>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Envoyez un e-mail détaillé concernant votre besoin professionnel.</p>
                </div>
              </a>

              {/* Residence */}
              <div className="flex items-start space-x-3.5 bg-slate-950/40 border border-slate-850/40 p-4 rounded-xl">
                <div className="p-2.5 rounded-lg bg-teal-500/10 text-teal-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-slate-400 font-bold">Résidence Physique</div>
                  <div className="text-[13px] text-slate-200 font-bold">Abomey-Calavi, Bénin</div>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Résident en zone universitaire, disponible pour déplacements.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Availability calendar / widget */}
          <div className="bg-slate-900/20 border border-slate-850 rounded-2xl p-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Heures de Disponibilité</span>
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              N'hésitez pas à me contacter à tout moment. Je réponds généralement en moins de 2 heures en semaine.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850/80 text-center">
                <span className="text-[10px] text-slate-500 block">Lundi - Vendredi</span>
                <span className="font-bold text-slate-200">08:00 - 19:00 GMT+1</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850/80 text-center">
                <span className="text-[10px] text-slate-500 block">Samedi</span>
                <span className="font-bold text-slate-200">09:00 - 17:00 GMT+1</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Message Form */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 relative">
            
            <h3 className="text-base font-bold text-white mb-6">Envoyer un Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1 text-left">
                  <label className="text-slate-400 font-semibold">Nom Complet :</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Jean Dupont"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-slate-200 placeholder-slate-600 focus:border-emerald-500/60 focus:ring-0 focus:outline-none"
                  />
                </div>
                {/* Email */}
                <div className="space-y-1 text-left">
                  <label className="text-slate-400 font-semibold">Adresse E-mail :</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: jean.dupont@mail.com"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-slate-200 placeholder-slate-600 focus:border-emerald-500/60 focus:ring-0 focus:outline-none"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1 text-left">
                <label className="text-slate-400 font-semibold">Objet du Message :</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex: Proposition de stage / Consultation de profil"
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-slate-200 placeholder-slate-600 focus:border-emerald-500/60 focus:ring-0 focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="space-y-1 text-left">
                <label className="text-slate-400 font-semibold">Votre Message :</label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Rédigez votre message ici..."
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-slate-200 placeholder-slate-600 focus:border-emerald-500/60 focus:ring-0 focus:outline-none resize-none"
                />
              </div>

              {/* Submit Status Overlays */}
              {submitStatus === 'success' && (
                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center space-x-2 text-emerald-400 font-bold">
                  <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>Votre message a été simulé avec succès ! Merci pour votre intérêt.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center space-x-2 text-red-400 font-bold">
                  <ShieldAlert className="w-4.5 h-4.5 shrink-0" />
                  <span>Veuillez remplir tous les champs obligatoires (Nom, Email et Message).</span>
                </div>
              )}

              {/* Send Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500 via-teal-600 to-blue-600 hover:from-emerald-400 hover:to-blue-400 text-slate-950 disabled:opacity-55 transition-all duration-300 shadow-lg shadow-teal-500/10"
              >
                {isSubmitting ? (
                  <span>Envoi en cours...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Envoyer le Message</span>
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

      </section>
      
    </div>
  );
};
