import React, { useState } from 'react';
import { GraduationCap, Award, Compass, Mail, Phone, MapPin, Printer, CheckCircle, Download } from 'lucide-react';

export const About: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'networking' | 'dev' | 'geography'>('all');

  const skillCategories = [
    { id: 'all', label: 'Toutes les compétences' },
    { id: 'networking', label: 'Réseaux & Sécurité' },
    { id: 'dev', label: 'Fullstack & Web' },
    { id: 'geography', label: 'Géographie & SIG' },
  ];

  const skillsList = [
    // Networking
    { name: 'CCNA 1, 2 & 3', category: 'networking', level: 95, desc: 'Protocoles de routage (OSPF, EIGRP), Commutation LAN/VLANs, ACLs, NAT/PAT, VPN, Sécurité.' },
    { name: 'Cisco Packet Tracer', category: 'networking', level: 90, desc: 'Conception, configuration et simulation de topologies complexes LAN/WAN, adressage IPv4/IPv6.' },
    { name: 'Nmap / Zenmap', category: 'networking', level: 85, desc: 'Audit de ports, analyse de trafic, scripts NSE, détection de pare-feu, contournement d\'IDS.' },
    { name: 'Sécurité des Systèmes', category: 'networking', level: 80, desc: 'Renforcement Linux/Windows Server, cryptographie, gestion des accès, analyse de vulnérabilités.' },
    // Dev Web
    { name: 'Laravel (PHP)', category: 'dev', level: 88, desc: 'Architecture MVC, REST APIs, Blade, Eloquent ORM, authentification, middleware, base de données.' },
    { name: 'Next.js & React (TS)', category: 'dev', level: 85, desc: 'Server-side Rendering (SSR), Static Site Generation, routage dynamique, Tailwind CSS, state management.' },
    { name: 'MySQL / PostgreSQL', category: 'dev', level: 80, desc: 'Modélisation relationnelle, indexation, requêtes complexes et optimisation de bases de données.' },
    { name: 'Git & CI/CD', category: 'dev', level: 78, desc: 'Contrôle de version collaboratif, GitHub, déploiement continu, environnements de production.' },
    // Geography
    { name: 'Cartographie & SIG', category: 'geography', level: 82, desc: 'Utilisation de QGIS/ArcGIS, relevé GPS, tracé de cartes de risques d\'inondations à Abomey-Calavi.' },
    { name: 'Climatologie Appliquée', category: 'geography', level: 80, desc: 'Analyse de données météorologiques, modélisation climatique régionale, calculs d\'indices thermiques.' },
    { name: 'Hydrographie & Hydrologie', category: 'geography', level: 78, desc: 'Étude des débits des cours d\'eau (ex. Fleuve Ouémé), dynamique du lac Nokoué et gestion de l\'eau.' },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillsList 
    : skillsList.filter(s => s.category === activeCategory);

  const printCV = () => {
    window.print();
  };

  return (
    <div className="space-y-20 pb-20 animate-fade-in text-left">
      
      {/* Header Title */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="border-b border-slate-850 pb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            À Propos de Moi
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Découvrez mon parcours académique et mon Curriculum Vitae complet.
          </p>
        </div>
      </section>

      {/* Bio and Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left - Short Bio Details */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />
            
            {/* Profile Avatar/Initials */}
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-blue-600 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-teal-500/10">
                AR
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">AKODEA Regis</h2>
                <p className="text-xs text-slate-400 font-semibold">Abomey-Calavi, Bénin</p>
              </div>
            </div>

            {/* Fast Stats */}
            <div className="border-t border-slate-800/80 pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Téléphone</span>
                <a href="https://wa.me/2290195523376" className="text-emerald-400 font-bold hover:underline">+229 01 95 52 33 76</a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Email</span>
                <a href="mailto:regisakodea97@gmail.com" className="text-blue-400 font-bold hover:underline">regisakodea97@gmail.com</a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Statut</span>
                <span className="text-slate-300 font-semibold">Étudiant en SSRI (2e Année)</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Diplômes</span>
                <span className="text-slate-300 font-semibold">Licencie en Géographie</span>
              </div>
            </div>
          </div>

          {/* Academic Timeline widget */}
          <div className="bg-slate-900/20 border border-slate-850 rounded-2xl p-6 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>Parcours Académique</span>
            </h3>
            
            <div className="space-y-4 relative pl-4 border-l border-slate-800">
              {/* SRI */}
              <div className="relative space-y-1">
                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 border-4 border-slate-950" />
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">2024 - Présent</span>
                <h4 className="text-xs font-bold text-white leading-tight">Licence 2 en Sécurité des Systèmes & Réseaux</h4>
                <p className="text-[11px] text-slate-500">Institut Universitaire Les Cours Sonou / Abomey-Calavi, Bénin. Spécialisation en sécurité, des systèmes et réseau Informatique.</p>
              </div>

              {/* Geography License */}
              <div className="relative space-y-1">
                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-4 border-slate-950" />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">2020 - 2023</span>
                <h4 className="text-xs font-bold text-white leading-tight">Licence en Géographie de l'Environnement</h4>
                <p className="text-[11px] text-slate-500">Université d'Abomey-Calavi (UAC). Domaines d'étude: climatologie urbaine, hydrographie côtière et cartographie (SIG).</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Vision and Strategy */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-white">Qui suis-je ?</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Je m'appelle <strong>AKODEA Regis</strong>, résident à Abomey-Calavi au Bénin. Mon parcours est animé par une curiosité scientifique double. D'un côté, je me consacre à la <strong>cybersécurité</strong> et à la <strong>gestion des infrastructures réseaux</strong> (Cisco Packet Tracer, Nmap, certifications CCNA 1, 2, 3) afin de concevoir des réseaux résilients et sécurisés face aux menaces modernes.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              De l'autre, j'ai obtenu ma licence en <strong>Géographie de l'Environnement</strong>. Ce parcours universitaire m'a donné des bases scientifiques solides en cartographie numérique (Systèmes d'Information Géographique - SIG), en climatologie et en hydrographie. 
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pour connecter ces deux passions, je me suis formé au <strong>développement web Fullstack (Laravel & Next.js)</strong>. Cette expertise technique me permet de concevoir des plateformes d'analyse environnementale dynamiques, connectées en temps réel à des stations de mesures protégées par des architectures réseaux sécurisées.
            </p>
          </div>

          {/* Interactive Skill matrix filter */}
          <div className="space-y-6 pt-4 border-t border-slate-850">
            <div className="flex flex-wrap gap-2">
              {skillCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-emerald-500/10 to-blue-500/10 text-white border-emerald-500/40 shadow-lg'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Skill Progress Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredSkills.map((skill, index) => (
                <div key={index} className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">{skill.name}</h4>
                      <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">{skill.level}%</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{skill.desc}</p>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden mt-4">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 rounded-full transition-all duration-1000" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Printable / Digital Professional CV section */}
      <section id="cv-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 print:bg-white print:text-black print:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-850 pb-4 print:hidden">
          <div>
            <h3 className="text-xl font-extrabold text-white">Curriculum Vitae </h3>
            <p className="text-xs text-slate-400 mt-1">Découvrez la version formatée de mon CV professionnel.</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <a
              href="/CV_Dossou_Ahossomon_Regis_AKODEA.pdf"
              download="cv.pdf"
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger mon CV</span>
            </a>
            <a
              href="https://wa.me/2290195523376?text=Bonjour%20Regis,%20j'ai%20consulte%20votre%20portfolio%20et%20j'aimerais%20recevoir%20votre%20CV%20format%20PDF."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Demander par WhatsApp</span>
            </a>
          </div>
        </div>

        {/* The CV layout */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden print:border-0 print:shadow-none print:rounded-none">
          
          {/* Top header of CV */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-850 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center print:bg-white print:text-black">
            <div className="md:col-span-8 space-y-3 text-left">
              <h2 className="text-3xl font-black text-white tracking-tight print:text-black">AKODEA Regis</h2>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-emerald-400 print:text-emerald-600">
                Ingénieur Réseaux & Sécurité en formation | Développeur Web Fullstack
              </h3>
              <p className="text-xs text-slate-400 print:text-slate-600 max-w-2xl leading-relaxed">
                Double expertise unique associant les systèmes & réseaux sécurisés (CCNA 1-2-3, Cisco, Nmap) et la géographie environnementale. Conception d'applications web robustes et interactives adaptées à l'exploitation de données environnementales complexes.
              </p>
            </div>
            {/* Contact Box */}
            <div className="md:col-span-4 bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-2.5 text-xs text-left print:bg-slate-50 print:text-black print:border-slate-200">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300 print:text-slate-700 font-medium">Abomey-Calavi, Bénin</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <a href="https://wa.me/2290195523376" className="text-slate-300 print:text-slate-700 font-semibold hover:underline">+229 01 95 52 33 76</a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-teal-400" />
                <a href="mailto:regisakodea97@gmail.com" className="text-slate-300 print:text-slate-700 font-semibold hover:underline break-all">regisakodea97@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Main CV Grid split: 7 cols for experience/education, 5 cols for tech/certs */}
          <div className="p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 print:bg-white print:text-black">
            
            {/* Left Side: Education & Projects */}
            <div className="md:col-span-7 space-y-8 text-left">
              
              {/* Section: Formation */}
              <div className="space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 border-b border-slate-900 pb-2 flex items-center space-x-2 print:text-emerald-600 print:border-slate-200">
                  <GraduationCap className="w-4 h-4" />
                  <span>Formation Académique</span>
                </h4>
                
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-white print:text-black text-sm">2ème Année DUT - Sécurité des Systèmes & Réseaux (SRI)</span>
                      <span className="text-blue-400 font-extrabold">2024 - Présent</span>
                    </div>
                    <p className="text-xs text-slate-500 print:text-slate-600">
                      Formation axée sur la conception, la maintenance, le diagnostic et l'audit de sécurité des architectures informatiques LAN, WAN et WLAN. Certifications CCNA 1, 2 et 3 complétées.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-white print:text-black text-sm">Licence en Géographie de l'Environnement</span>
                      <span className="text-emerald-400 font-extrabold">2020 - 2023</span>
                    </div>
                    <p className="text-xs text-slate-500 print:text-slate-600">
                      Université d'Abomey-Calavi. Étude approfondie des géosystèmes, maîtrise des bases en cartographie (SIG), analyse climatologique et hydrographique pour l'aménagement territorial.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section: Projets Clés */}
              <div className="space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 border-b border-slate-900 pb-2 flex items-center space-x-2 print:text-emerald-600 print:border-slate-200">
                  <Award className="w-4 h-4" />
                  <span>Projets et Réalisations</span>
                </h4>

                <div className="space-y-5">
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-white print:text-black">Simulateur WAN Hybride Double LAN</h5>
                    <p className="text-xs text-slate-500 print:text-slate-600">
                      Modélisation d'un réseau inter-villes (Calavi-Cotonou) interconnecté en OSPF / Routage statique, équipé de pare-feux (Firewall) pour le blocage ICMP/HTTP et de VLANs.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-white print:text-black">Scanner de Réseau Nmap Intégré</h5>
                    <p className="text-xs text-slate-500 print:text-slate-600">
                      Développement d'un analyseur de ports réseau en ligne identifiant les hôtes actifs, les ports ouverts, les versions de services et générant des rapports de vulnérabilités CVE.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-white print:text-black">EcoMap Bénin</h5>
                    <p className="text-xs text-slate-500 print:text-slate-600">
                      Plateforme cartographique web affichant les fluctuations hydrographiques du lac Nokoué et de l'Ouémé ainsi que les tendances climatologiques d'Abomey-Calavi.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Certifications & Technos */}
            <div className="md:col-span-5 space-y-8 text-left border-l border-slate-900 pl-4 sm:pl-8 md:border-l print:border-slate-250">
              
              {/* Section: Certifications */}
              <div className="space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-blue-400 border-b border-slate-900 pb-2 flex items-center space-x-2 print:text-blue-600 print:border-slate-200">
                  <Award className="w-4 h-4" />
                  <span>Certifications</span>
                </h4>
                
                <ul className="space-y-2.5 text-xs">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-slate-300 print:text-slate-700 font-medium">CCNA 1: Introduction aux Réseaux</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-slate-300 print:text-slate-700 font-medium">CCNA 2: Routage & Commutation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-slate-300 print:text-slate-700 font-medium">CCNA 3: Réseaux Entreprise & Sécurité</span>
                  </li>
                </ul>
              </div>

              {/* Section: Environnements & Logiciels */}
              <div className="space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-blue-400 border-b border-slate-900 pb-2 flex items-center space-x-2 print:text-blue-600 print:border-slate-200">
                  <Compass className="w-4 h-4" />
                  <span>Outils & Technologies</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="text-slate-400 print:text-slate-500 font-bold uppercase tracking-wider text-[10px] mb-1">Réseaux & Sécurité</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Cisco Packet Tracer', 'Nmap', 'Wireshark', 'Linux Security'].map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-850 print:bg-slate-100 print:text-slate-800 print:border-slate-200 font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-slate-400 print:text-slate-500 font-bold uppercase tracking-wider text-[10px] mb-1">Développement Fullstack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Laravel', 'Next.js', 'React.js', 'MySQL', 'Git'].map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-850 print:bg-slate-100 print:text-slate-800 print:border-slate-200 font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-slate-400 print:text-slate-500 font-bold uppercase tracking-wider text-[10px] mb-1">Sciences Environnementales</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['QGIS / Cartographie', 'Climatologie', 'Hydrographie'].map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-850 print:bg-slate-100 print:text-slate-800 print:border-slate-200 font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* CV Footer message */}
          <div className="bg-slate-900/30 border-t border-slate-850 px-8 py-5 text-center text-[10px] text-slate-500 print:hidden">
            Ce Curriculum Vitae a été généré numériquement pour s'adapter à un affichage dynamique et réactif. 
          </div>
        </div>
      </section>

    </div>
  );
};
