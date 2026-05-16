import React, { useState } from 'react';
import { Shield, Play, Map, Terminal, AlertTriangle, CheckCircle2, Cpu, Server, Compass, RefreshCw, ChevronRight, Database, FileCode, Info, Radio } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'scanner' | 'wan' | 'ecomap'>('scanner');

  // ==========================================
  // PROJECT 1: SCANNER DE RESEAU (NMAP SIM)
  // ==========================================
  const [scannerTarget, setScannerTarget] = useState<'laravel' | 'cisco' | 'ecomap'>('laravel');
  const [scanType, setScanType] = useState<'syn' | 'tcp' | 'udp' | 'ping'>('syn');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [scanResults, setScanResults] = useState<any>(null);

  const targetsData = {
    laravel: {
      name: 'Serveur Web Laravel (Abomey-Calavi)',
      ip: '192.168.1.45',
      os: 'Ubuntu Server 22.04 LTS (Linux Kernel 5.15)',
      ports: [
        { port: 80, state: 'open', service: 'http', version: 'Apache httpd 2.4.52', risk: 'low', desc: 'Serveur HTTP standard configuré correctement.' },
        { port: 443, state: 'open', service: 'https', version: 'Apache httpd 2.4.52', risk: 'low', desc: 'Certificat SSL valide (Let\'s Encrypt).' },
        { port: 22, state: 'open', service: 'ssh', version: 'OpenSSH 7.2p2 (Outdated)', risk: 'medium', desc: 'Version d\'OpenSSH obsolète vulnérable à des attaques de déni de service (CVE-2016-6210).' },
        { port: 3306, state: 'open', service: 'mysql', version: 'MySQL 8.0.28', risk: 'high', desc: 'Port MySQL ouvert publiquement sur toutes les interfaces. Vulnérable aux attaques par force brute.' }
      ],
      remediations: [
        { title: 'Mettre à jour OpenSSH', code: 'sudo apt update && sudo apt install --only-upgrade openssh-server', desc: 'Installez la dernière version stable pour éliminer les vulnérabilités connues.' },
        { title: 'Sécuriser l\'accès MySQL', code: '# Modifier /etc/mysql/mysql.conf.d/mysqld.cnf\nbind-address = 127.0.0.1', desc: 'Restreignez l\'écoute de MySQL à l\'interface de boucle locale (localhost) uniquement.' }
      ]
    },
    cisco: {
      name: 'Routeur WAN Cisco ISR 4331 (Cotonou Gateway)',
      ip: '10.0.0.2',
      os: 'Cisco IOS-XE 16.9.5',
      ports: [
        { port: 22, state: 'open', service: 'ssh', version: 'Cisco SSH v2', risk: 'low', desc: 'Configuration SSH sécurisée avec chiffrement fort.' },
        { port: 23, state: 'open', service: 'telnet', version: 'Cisco IOS Telnet (Insecure)', risk: 'high', desc: 'Le protocole Telnet transmet les identifiants et commandes en clair. Risque d\'interception de mot de passe.' },
        { port: 161, state: 'open', service: 'snmp', version: 'SNMPv2c (Community: public)', risk: 'medium', desc: 'Utilisation de la communauté SNMP par défaut ("public") permettant de lire la configuration du routeur.' },
        { port: 80, state: 'closed', service: 'http', version: 'Blocked', risk: 'low', desc: 'Serveur HTTP d\'administration désactivé ou bloqué.' }
      ],
      remediations: [
        { title: 'Désactiver Telnet et forcer SSH sur le routeur', code: 'Router(config)# line vty 0 4\nRouter(config-line)# transport input ssh\nRouter(config-line)# exit', desc: 'Bloque les connexions Telnet non sécurisées et force l\'utilisation de SSH pour la console.' },
        { title: 'Sécuriser les communautés SNMP', code: 'Router(config)# no snmp-server community public RO\nRouter(config)# snmp-server community C@laviSec2026 RO 10', desc: 'Supprime la communauté public et en configure une complexe avec restriction par ACL.' }
      ]
    },
    ecomap: {
      name: 'Serveur Cartographique Next.js (EcoMap)',
      ip: '192.168.2.10',
      os: 'Debian GNU/Linux 11',
      ports: [
        { port: 80, state: 'open', service: 'http', version: 'Nginx 1.18.0', risk: 'low', desc: 'Reverse proxy Nginx correctement configuré.' },
        { port: 3000, state: 'open', service: 'node-dev', version: 'Next.js Dev Server', risk: 'medium', desc: 'Serveur de développement NextJS exposé au public au lieu de tourner en production via Nginx.' },
        { port: 5432, state: 'closed', service: 'postgresql', version: 'Blocked', risk: 'low', desc: 'Base de données PostgreSQL protégée ou non active.' }
      ],
      remediations: [
        { title: 'Déployer en mode Production', code: 'npm run build && npm run start\n# Configurer Nginx pour proxy-pass vers localhost:3000', desc: 'Ne lancez jamais le serveur de développement en production. Construisez le build optimisé.' },
        { title: 'Bloquer le port 3000 au niveau du Pare-feu', code: 'sudo ufw deny 3000/tcp\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp', desc: 'Utilisez UFW pour bloquer les connexions directes sur le port 3000 et forcer le passage par le proxy Nginx.' }
      ]
    }
  };

  const runScanner = () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanLogs([]);
    setScanResults(null);

    const scanFlags: Record<typeof scanType, string> = {
      syn: '-sS',
      tcp: '-sT',
      udp: '-sU',
      ping: '-sn'
    };
    const scanFlag = scanFlags[scanType];
    const command = scanType === 'ping'
      ? `> nmap ${scanFlag} ${targetsData[scannerTarget].ip}`
      : `> nmap ${scanFlag} -O ${targetsData[scannerTarget].ip}`;

    const scanMethodLabel = scanType === 'syn'
      ? 'SYN Scan'
      : scanType === 'tcp'
        ? 'TCP Connect Scan'
        : scanType === 'udp'
          ? 'UDP Scan'
          : 'Host discovery';

    const logs = scanType === 'ping'
      ? [
          command,
          `Starting Nmap 9.00 ( https://nmap.org ) at ${new Date().toLocaleTimeString()}`,
          `Initiating host discovery on ${targetsData[scannerTarget].ip}...`,
          `Host ${targetsData[scannerTarget].ip} appears to be up (0.00035s latency).`,
          `Nmap scan report for ${targetsData[scannerTarget].name} (${targetsData[scannerTarget].ip})`,
          `Host is up.`,
          `Nmap done: 1 IP address (1 host up) scanned in 0.03 seconds`
        ]
      : [
          command,
          `Starting Nmap 9.00 ( https://nmap.org ) at ${new Date().toLocaleTimeString()}`,
          `Initiating ${scanMethodLabel} on ${targetsData[scannerTarget].ip}...`,
          `Host is up (0.00035s latency).`,
          scanType === 'tcp'
            ? `Scanning TCP ports with a full connect handshake...`
            : scanType === 'syn'
              ? `Scanning ports using SYN stealth technique...`
              : `Scanning UDP ports with probe packets...`,
          `Analyzing service banner signatures...`,
          `Attempting OS fingerprinting detection...`,
          `Parsing active Nmap Scripting Engine (NSE) rules...`,
          `Generating final security report...`,
          `Nmap scan completed successfully.`
        ];

    let currentLogIdx = 0;
    const interval = setInterval(() => {
      if (currentLogIdx < logs.length) {
        setScanLogs(prev => [...prev, logs[currentLogIdx]]);
        setScanProgress(Math.round(((currentLogIdx + 1) / logs.length) * 100));
        currentLogIdx++;
      } else {
        clearInterval(interval);
        setIsScanning(false);
        if (scanType === 'ping') {
          setScanResults({
            ...targetsData[scannerTarget],
            os: 'Host discovery uniquement',
            ports: [],
            remediations: [
              {
                title: 'Ping Sweep détecté',
                code: `nmap ${scanFlag} ${targetsData[scannerTarget].ip}`,
                desc: 'Aucun scan de port effectué : cette simulation se contente de vérifier si l’hôte est disponible.'
              }
            ]
          });
        } else {
          setScanResults({
            ...targetsData[scannerTarget],
            scanTypeLabel: scanType === 'tcp' ? 'TCP Connect (-sT)' : scanType === 'syn' ? 'SYN (-sS)' : 'UDP (-sU)'
          });
        }
      }
    }, 400);
  };

  // ==========================================
  // PROJECT 2: SIMULATEUR WAN DOUBLE LAN
  // ==========================================
  const [routingProtocol, setRoutingProtocol] = useState<'none' | 'static' | 'ospf'>('static');
  const [firewallMode, setFirewallMode] = useState<'allow' | 'block_icmp' | 'block_http'>('allow');
  const [pingSource, setPingSource] = useState<'calavi_a' | 'calavi_b'>('calavi_a');
  const [pingDest, setPingDest] = useState<'cotonou_srv' | 'cotonou_c'>('cotonou_srv');
  const [pingType, setPingType] = useState<'icmp' | 'http'>('icmp');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [simStep, setSimStep] = useState<number>(-1); // -1: inactive, 0: source, 1: sw_calavi, 2: rt_calavi, 3: wan, 4: rt_cotonou, 5: sw_cotonou, 6: dest
  const [simStatus, setSimStatus] = useState<'success' | 'failed' | 'filtered' | 'none'>('none');

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(0);
    setSimLogs([`[CLI] Lancement du test : Source = ${pingSource === 'calavi_a' ? 'Client A (192.168.1.10)' : 'Client B (192.168.1.20)'} -> Dest = ${pingDest === 'cotonou_srv' ? 'Serveur Web (192.168.2.10)' : 'Client C (192.168.2.20)'}`]);
    setSimStatus('none');

    const steps = [
      { name: 'Source', log: `Paquet ${pingType.toUpperCase()} encapsulé. Passerelle par défaut : 192.168.1.1` },
      { name: 'Switch Calavi', log: `Switch Calavi transmet la trame Ethernet vers le port de la passerelle.` },
      { name: 'Routeur Calavi', log: `Routeur Calavi reçoit le paquet IP. Vérification de la table de routage...` },
      { name: 'Lien WAN', log: `Lien WAN Série (10.0.0.1 -> 10.0.0.2) en cours de traversée...` },
      { name: 'Routeur Cotonou', log: `Routeur Cotonou reçoit le paquet. Application des règles de Firewall (ACL)...` },
      { name: 'Switch Cotonou', log: `Switch Cotonou commute le paquet vers la destination.` },
      { name: 'Destination', log: `Paquet reçu avec succès à la destination !` }
    ];

    let stepIndex = 0;
    const timer = setInterval(() => {
      if (stepIndex < steps.length) {
        setSimStep(stepIndex);
        const currentStep = steps[stepIndex];

        // Custom routing/firewall checks at specific points
        if (stepIndex === 2) { // Routeur Calavi routing check
          if (routingProtocol === 'none') {
            setSimLogs(prev => [...prev, `[Routeur Calavi] ERREUR : Aucune route pour le sous-réseau 192.168.2.0/24. Paquet rejeté.`]);
            setSimStatus('failed');
            setIsSimulating(false);
            clearInterval(timer);
            return;
          } else {
            const routeType = routingProtocol === 'static' ? 'Route Statique (S* 192.168.2.0/24 [1/0] via 10.0.0.2)' : 'OSPF v2 (O 192.168.2.0/24 [110/65] via 10.0.0.2)';
            setSimLogs(prev => [...prev, `[Routeur Calavi] Routage trouvé via ${routeType}. Transmission vers l'interface Serial0/0/0.`]);
          }
        } else if (stepIndex === 4) { // Routeur Cotonou ACL check
          if (firewallMode === 'block_icmp' && pingType === 'icmp') {
            setSimLogs(prev => [...prev, `[Routeur Cotonou] ALERTE : Paquet ICMP bloqué par l'ACL 101 (access-list 101 deny icmp any any). Paquet jeté.`]);
            setSimStatus('filtered');
            setIsSimulating(false);
            clearInterval(timer);
            return;
          } else if (firewallMode === 'block_http' && pingType === 'http') {
            setSimLogs(prev => [...prev, `[Routeur Cotonou] ALERTE : Requête TCP/80 bloquée par l'ACL 102 (access-list 102 deny tcp any any eq 80). Paquet jeté.`]);
            setSimStatus('filtered');
            setIsSimulating(false);
            clearInterval(timer);
            return;
          } else {
            const aclStatus = firewallMode === 'allow' ? 'Autorisé (Aucune restriction)' : 'Autorisé (ACL non correspondante)';
            setSimLogs(prev => [...prev, `[Routeur Cotonou] Firewall ACL : ${aclStatus}. Acheminement vers FastEthernet0/0.`]);
          }
        } else {
          setSimLogs(prev => [...prev, `[${currentStep.name}] ${currentStep.log}`]);
        }

        stepIndex++;
      } else {
        // Success return trip
        setSimLogs(prev => [...prev, `[SUCCESS] Réponse reçue ! Ping réussi. Latence estimée : 12.4ms.`]);
        setSimStatus('success');
        setIsSimulating(false);
        clearInterval(timer);
      }
    }, 1200);
  };

  // ==========================================
  // PROJECT 3: ECOMAP BENIN (ENVIRONMENTAL GIS)
  // ==========================================
  const [selectedRegion, setSelectedRegion] = useState<'sud' | 'centre' | 'nord'>('sud');
  const [mapOverlay, setMapOverlay] = useState<'climat' | 'hydro' | 'risk'>('climat');
  const [gisCodeTab, setGisCodeTab] = useState<'next' | 'laravel'>('next');

  const regionsData = {
    sud: {
      name: 'Région Sud (Abomey-Calavi, Cotonou, Ouémé, Lac Nokoué)',
      climat: { temp: '27.5°C', rain: '1300 mm/an', hum: '82%', desc: 'Climat subéquatorial (basse altitude). Deux saisons des pluies et deux saisons sèches.' },
      hydro: { level: '2.4m (Niveau moyen)', flow: '120 m³/s', risk: 'Élevé (Inondations régulières du fleuve Ouémé)', desc: 'Région fortement influencée par la lagune de Cotonou et le lac Nokoué.' },
      risques: [
        { name: 'Inondation', level: 'Élevé', desc: 'Risque de crues dans les zones périurbaines d\'Abomey-Calavi.' },
        { name: 'Érosion côtière', level: 'Critique', desc: 'Régression du trait de côte au sud de Cotonou.' }
      ]
    },
    centre: {
      name: 'Région Centre (Dassa-Zoumè, Savalou, Zou)',
      climat: { temp: '28.8°C', rain: '1050 mm/an', hum: '65%', desc: 'Climat de transition soudano-guinéen. Relief de collines rocheuses.' },
      hydro: { level: '1.2m (Niveau bas)', flow: '45 m³/s', risk: 'Modéré (Sécheresse saisonnière)', desc: 'Bassins versants des rivières Zou et Couffo.' },
      risques: [
        { name: 'Sécheresse', level: 'Modéré', desc: 'Pénurie d\'eau temporaire lors de la grande saison sèche.' },
        { name: 'Déforestation', level: 'Moyen', desc: 'Coupe abusive pour le charbon de bois.' }
      ]
    },
    nord: {
      name: 'Région Nord (Parakou, Kandi, Atacora)',
      climat: { temp: '30.2°C', rain: '900 mm/an', hum: '45%', desc: 'Climat soudanien (semi-aride). Une seule saison des pluies et une longue saison sèche.' },
      hydro: { level: '0.8m', flow: '20 m³/s', risk: 'Faible (Crues rares)', desc: 'Bassin du fleuve Niger et cours d\'eau de l\'Atacora.' },
      risques: [
        { name: 'Désertification', level: 'Élevé', desc: 'Avancée progressive du Sahel et érosion éolienne.' },
        { name: 'Feux de brousse', level: 'Élevé', desc: 'Fréquents en période d\'harmattan.' }
      ]
    }
  };

  const nextCodeSnippet = `// Next.js API Route: pages/api/gis/data.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/db'; // ORM Prisma / NextJS

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { region, metric } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    // Récupération des données cartographiques et hydrographiques sécurisées
    const data = await db.environmentalMetrics.findMany({
      where: {
        region: String(region),
        metricType: String(metric),
        isActive: true
      },
      orderBy: { timestamp: 'desc' },
      take: 10
    });

    return res.status(200).json({
      success: true,
      region,
      metric,
      coordinates: getGeoCoordinates(region),
      data
    });
  } catch (error) {
    return res.status(500).json({ error: 'Erreur serveur API NextJS' });
  }
}`;

  const laravelCodeSnippet = `<?php
// Laravel Eloquent Controller: App\\Http\\Controllers\\GisDataController.php

namespace App\\Http\\Controllers;

use App\\Models\\EnvironmentalMetric;
use Illuminate\\Http\\Request;
use Illuminate\\Support/Facades\\Validator;

class GisDataController extends Controller
{
    /**
     * Récupérer les indicateurs hydrographiques et climatologiques du Bénin
     */
    public function getMetricsByRegion(Request $request, $region)
    {
        $validator = Validator::make(['region' => $region], [
            'region' => 'required|in:sud,centre,nord'
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => 'Région invalide'], 400);
        }

        // Récupération des données à l'aide de l'ORM Eloquent
        $metrics = EnvironmentalMetric::where('region', $region)
            ->where('status', 'active')
            ->latest()
            ->limit(5)
            ->get();

        return response()->json([
            'status' => 'success',
            'region' => $region,
            'data' => $metrics,
            'source' => 'Laravel Fullstack API'
        ], 200);
    }
}`;

  return (
    <div className="space-y-12 pb-20 animate-fade-in text-left">
      
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="border-b border-slate-850 pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Démos & Projets Pratiques
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Démos interactives et entièrement fonctionnelles illustrant mes compétences en Réseau, Cybersécurité et Développement Web Fullstack.
            </p>
          </div>

          {/* Switch Demo Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-950 border border-slate-850 p-1.5 rounded-2xl shrink-0">
            <button
              onClick={() => setActiveTab('scanner')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'scanner'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>01. Scanner de Réseau</span>
            </button>
            <button
              onClick={() => setActiveTab('wan')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'wan'
                  ? 'bg-emerald-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>02. Simulateur WAN</span>
            </button>
            <button
              onClick={() => setActiveTab('ecomap')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'ecomap'
                  ? 'bg-teal-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>03. EcoMap Bénin</span>
            </button>
          </div>
        </div>
      </section>

      {/* Demo Displays */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TAB 1: SCANNER DE RESEAU */}
        {activeTab === 'scanner' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Configuration Control Panel */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center space-x-2">
                  <Terminal className="w-5 h-5 text-blue-400" />
                  <span>Configuration du Scan</span>
                </h3>
                
                {/* Target selection */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400">Sélectionner la cible :</label>
                  <div className="grid grid-cols-1 gap-2">
                    {(Object.keys(targetsData) as Array<keyof typeof targetsData>).map(targetKey => (
                      <button
                        key={targetKey}
                        onClick={() => setScannerTarget(targetKey)}
                        className={`px-4 py-3 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                          scannerTarget === targetKey
                            ? 'bg-blue-500/10 border-blue-500 text-blue-400 font-semibold shadow-lg shadow-blue-500/5'
                            : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-slate-200">{targetsData[targetKey].name}</div>
                          <div className="text-[10px] text-slate-500 font-mono mt-0.5">{targetsData[targetKey].ip}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scan Type Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400">Type de Scan Nmap :</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'syn', label: 'SYN Scan (-sS)' },
                      { id: 'tcp', label: 'TCP Connect (-sT)' },
                      { id: 'udp', label: 'UDP Scan (-sU)' },
                      { id: 'ping', label: 'Ping Sweep (-sn)' }
                    ].map(type => (
                      <button
                        key={type.id}
                        onClick={() => setScanType(type.id as any)}
                        className={`py-2.5 rounded-xl text-xs text-center border font-semibold transition-all ${
                          scanType === type.id
                            ? 'bg-blue-600 text-white border-blue-500'
                            : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scan Trigger button */}
                <button
                  onClick={runScanner}
                  disabled={isScanning}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white shadow-lg shadow-blue-600/15 hover:shadow-blue-600/20 transition-all duration-300"
                >
                  {isScanning ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Scan en cours ({scanProgress}%)</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Lancer le scan Nmap</span>
                    </>
                  )}
                </button>
              </div>

              {/* Contextual info */}
              <div className="bg-slate-900/10 border border-slate-850 p-5 rounded-xl text-xs space-y-2">
                <h4 className="font-bold text-slate-300 flex items-center space-x-2">
                  <Info className="w-4 h-4 text-blue-400" />
                  <span>Audit Nmap & CCNA 3</span>
                </h4>
                <p className="text-slate-500 leading-relaxed">
                  Cette simulation utilise les signatures réelles des protocoles réseaux enseignées dans le module <strong>CCNA 3 (Enterprise Networking, Security, and Automation)</strong> pour identifier les failles d'administration (telnet obsolète, base de données exposée, firmware dépassé).
                </p>
              </div>
            </div>

            {/* Terminal Logs & Visual Results */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Terminal logs console */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-slate-900">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">nmap@console-sec: ~</span>
                  <span className="w-6" />
                </div>
                <div className="p-5 font-mono text-[11px] h-56 overflow-y-auto bg-slate-950 text-slate-300 space-y-1 text-left">
                  {scanLogs.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-2">
                      <Terminal className="w-8 h-8 text-slate-600 animate-pulse" />
                      <span>En attente du lancement du scan...</span>
                    </div>
                  )}
                  {scanLogs.map((log, i) => (
                    <p key={i} className={
                      (typeof log === 'string' && log.startsWith('>')) ? 'text-blue-400 font-semibold' :
                      (typeof log === 'string' && log.includes('completed')) ? 'text-emerald-400 font-semibold' : 'text-slate-300'
                    }>
                      {String(log)}
                    </p>
                  ))}
                  {isScanning && (
                    <span className="inline-block w-1.5 h-3 bg-blue-500 animate-pulse ml-1" />
                  )}
                </div>
              </div>

              {/* Scan Results & Security Audit Report */}
              {scanResults && (
                <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>Rapport d'analyse - {scanResults.name}</span>
                      {scanResults.scanTypeLabel && (
                        <span className="text-[11px] uppercase tracking-widest text-slate-400 bg-slate-950/70 px-2 py-0.5 rounded-md">
                          {scanResults.scanTypeLabel}
                        </span>
                      )}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 text-xs">
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                        <span className="text-slate-500 block">Adresse IP</span>
                        <span className="font-mono text-slate-200 font-bold">{scanResults.ip}</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                        <span className="text-slate-500 block">OS Détecté</span>
                        <span className="text-slate-200 font-semibold">{scanResults.os}</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 col-span-2 sm:col-span-1">
                        <span className="text-slate-500 block">Niveau d'Alerte</span>
                        <span className={`font-extrabold uppercase tracking-wider ${
                          scanResults.ports.some((p: any) => p.risk === 'high') ? 'text-red-400' :
                          scanResults.ports.some((p: any) => p.risk === 'medium') ? 'text-yellow-400' : 'text-emerald-400'
                        }`}>
                          {scanResults.ports.some((p: any) => p.risk === 'high') ? 'CRITIQUE' :
                           scanResults.ports.some((p: any) => p.risk === 'medium') ? 'MOYEN' : 'FAIBLE'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Table of ports */}
                  <div className="overflow-x-auto border border-slate-850 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-950 border-b border-slate-850 text-slate-400 font-bold">
                          <th className="p-3">Port</th>
                          <th className="p-3">État</th>
                          <th className="p-3">Service</th>
                          <th className="p-3">Version</th>
                          <th className="p-3">Sécurité</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scanResults.ports.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-4 text-slate-500 text-center">
                            Aucun port scanné pour un Ping Sweep.
                          </td>
                        </tr>
                      ) : (
                        scanResults.ports.map((p: any, idx: number) => (
                          <tr key={idx} className="border-b border-slate-950 hover:bg-slate-950/50 transition-colors">
                            <td className="p-3 font-mono text-slate-200 font-bold">{p.port}/tcp</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase text-[10px] font-bold">
                                {p.state}
                              </span>
                            </td>
                            <td className="p-3 font-mono text-slate-400">{p.service}</td>
                            <td className="p-3 text-slate-300">{p.version}</td>
                            <td className="p-3">
                              <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider border ${
                                p.risk === 'high' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                p.risk === 'medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              }`}>
                                {p.risk === 'high' ? 'Risque Majeur' :
                                 p.risk === 'medium' ? 'Modéré' : 'Sécurisé'}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                      </tbody>
                    </table>
                  </div>

                  {/* Detailed Risk explanations & Code Remediations */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center space-x-1.5">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      <span>Plan de remédiation et sécurisation</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {scanResults.remediations.map((rem: any, idx: number) => (
                        <div key={idx} className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-3">
                          <div>
                            <div className="text-xs font-extrabold text-white">{rem.title}</div>
                            <div className="text-[10.5px] text-slate-500 leading-relaxed mt-1">{rem.desc}</div>
                          </div>
                          <div className="bg-slate-900 rounded-lg p-2.5 border border-slate-800/60">
                            <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block mb-1">Commande de remédiation</span>
                            <pre className="text-[10px] font-mono text-blue-400 bg-transparent overflow-x-auto select-all leading-tight py-1">
                              {rem.code}
                            </pre>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: SIMULATEUR WAN DOUBLE LAN */}
        {activeTab === 'wan' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Controls Panel */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center space-x-2">
                  <Cpu className="w-5 h-5 text-emerald-400" />
                  <span>Console de routage WAN</span>
                </h3>

                {/* Select routing protocol */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 flex items-center justify-between">
                    <span>Routage Cisco :</span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">CCNA 2</span>
                  </label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-950 border border-slate-850 p-1 rounded-xl">
                    {[
                      { id: 'none', label: 'Aucun' },
                      { id: 'static', label: 'Statique' },
                      { id: 'ospf', label: 'OSPF v2' }
                    ].map(proto => (
                      <button
                        key={proto.id}
                        onClick={() => setRoutingProtocol(proto.id as any)}
                        className={`py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${
                          routingProtocol === proto.id
                            ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {proto.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select WAN Firewall / ACL Rules */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 flex items-center justify-between">
                    <span>Firewall ACL (Routeur WAN) :</span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">CCNA 3</span>
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { id: 'allow', label: 'Autoriser Tout (Pas d\'ACL)' },
                      { id: 'block_icmp', label: 'Bloquer ICMP (Accès Ping interdit)' },
                      { id: 'block_http', label: 'Bloquer HTTP (Accès Web interdit)' }
                    ].map(acl => (
                      <button
                        key={acl.id}
                        onClick={() => setFirewallMode(acl.id as any)}
                        className={`px-4 py-2.5 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                          firewallMode === acl.id
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-semibold'
                            : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <span>{acl.label}</span>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Source & Dest & Traffic selection */}
                <div className="space-y-3 border-t border-slate-850 pt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Source (Calavi)</span>
                      <select
                        value={pingSource}
                        onChange={(e) => setPingSource(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-850 text-xs text-slate-300 rounded-lg p-2"
                      >
                        <option value="calavi_a">Client A (192.168.1.10)</option>
                        <option value="calavi_b">Client B (192.168.1.20)</option>
                      </select>
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Dest (Cotonou)</span>
                      <select
                        value={pingDest}
                        onChange={(e) => setPingDest(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-850 text-xs text-slate-300 rounded-lg p-2"
                      >
                        <option value="cotonou_srv">Serveur (192.168.2.10)</option>
                        <option value="cotonou_c">Client C (192.168.2.20)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Type de paquet</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setPingType('icmp')}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          pingType === 'icmp'
                            ? 'bg-slate-950 border-emerald-500 text-emerald-400'
                            : 'bg-slate-950 border-slate-850 text-slate-400'
                        }`}
                      >
                        Ping (ICMP)
                      </button>
                      <button
                        onClick={() => setPingType('http')}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          pingType === 'http'
                            ? 'bg-slate-950 border-emerald-500 text-emerald-400'
                            : 'bg-slate-950 border-slate-850 text-slate-400'
                        }`}
                      >
                        Web (HTTP/80)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Launch Simulation */}
                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 hover:from-emerald-400 hover:to-blue-400 text-slate-950 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 shadow-lg shadow-emerald-500/10 transition-all duration-300"
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Transmission du paquet...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Lancer la Simulation WAN</span>
                    </>
                  )}
                </button>

              </div>
            </div>

            {/* Graph Simulator Panel */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Graphic Topography of WAN Network */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl text-center relative overflow-hidden">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center justify-between">
                  <span>Topologie Réseau (Cisco Packet Tracer Sim)</span>
                  <Radio className={`w-4 h-4 text-emerald-500 ${isSimulating ? 'animate-ping' : ''}`} />
                </h4>

                <div className="relative grid grid-cols-12 gap-1 items-center py-8 px-4 bg-slate-900/30 border border-slate-850 rounded-xl">
                  
                  {/* LAN ABOMEY-CALAVI (Left) */}
                  <div className="col-span-3 flex flex-col items-center space-y-6">
                    <span className="text-[9px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
                      LAN Calavi (192.168.1.0/24)
                    </span>
                    
                    {/* Clients A & B */}
                    <div className="flex flex-col space-y-3">
                      <div className={`p-2 border rounded-xl text-center transition-all ${
                        pingSource === 'calavi_a' ? 'bg-blue-500/10 border-blue-500' : 'bg-slate-950 border-slate-850'
                      } ${simStep === 0 && pingSource === 'calavi_a' ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950' : ''}`}>
                        <div className="text-[10px] font-bold text-slate-200">Client A</div>
                        <div className="text-[8px] font-mono text-slate-500">192.168.1.10</div>
                      </div>
                      <div className={`p-2 border rounded-xl text-center transition-all ${
                        pingSource === 'calavi_b' ? 'bg-blue-500/10 border-blue-500' : 'bg-slate-950 border-slate-850'
                      } ${simStep === 0 && pingSource === 'calavi_b' ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950' : ''}`}>
                        <div className="text-[10px] font-bold text-slate-200">Client B</div>
                        <div className="text-[8px] font-mono text-slate-500">192.168.1.20</div>
                      </div>
                    </div>

                    {/* Switch Calavi */}
                    <div className={`p-2 bg-slate-950 border border-slate-850 rounded-xl flex flex-col items-center w-20 ${
                      simStep === 1 ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950' : ''
                    }`}>
                      <Server className="w-5 h-5 text-slate-400" />
                      <span className="text-[8px] font-bold uppercase text-slate-500 mt-1">SW Calavi</span>
                    </div>
                  </div>

                  {/* Link lines representation */}
                  <div className="col-span-1 flex items-center justify-center">
                    <div className={`h-0.5 w-full transition-colors duration-500 ${simStep >= 1 ? 'bg-emerald-500' : 'bg-slate-800'}`} />
                  </div>

                  {/* ROUTERS & WAN LINK (Middle) */}
                  <div className="col-span-4 flex items-center justify-between bg-slate-950/80 border border-slate-850 p-3 rounded-2xl relative">
                    
                    {/* Router Calavi */}
                    <div className={`flex flex-col items-center p-2 bg-slate-900 border border-slate-800 rounded-xl ${
                      simStep === 2 ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950 bg-emerald-500/5' : ''
                    }`}>
                      <Cpu className="w-6 h-6 text-blue-400" />
                      <span className="text-[8px] font-bold uppercase text-slate-300 mt-1">RT Calavi</span>
                      <span className="text-[7px] font-mono text-slate-500">10.0.0.1</span>
                    </div>

                    {/* WAN Link Serial Cable */}
                    <div className="flex flex-col items-center justify-center flex-1 px-1">
                      <span className="text-[7px] font-bold text-slate-500 uppercase mb-1">Lien WAN</span>
                      <div className={`h-1 w-full relative transition-colors duration-500 ${
                        simStep >= 3 ? 'bg-emerald-500' : 'bg-slate-800'
                      }`}>
                        {/* Animated Packet Ball */}
                        {isSimulating && simStep === 3 && (
                          <div className="absolute -top-1 w-3 h-3 rounded-full bg-emerald-400 border border-slate-950 shadow-lg animate-ping" style={{ left: '50%' }} />
                        )}
                      </div>
                      <span className="text-[6px] font-mono text-slate-600 mt-1">OSPF Area 0</span>
                    </div>

                    {/* Router Cotonou */}
                    <div className={`flex flex-col items-center p-2 bg-slate-900 border border-slate-800 rounded-xl ${
                      simStep === 4 ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950 bg-emerald-500/5' : ''
                    }`}>
                      <Cpu className="w-6 h-6 text-emerald-400" />
                      <span className="text-[8px] font-bold uppercase text-slate-300 mt-1">RT Cotonou</span>
                      <span className="text-[7px] font-mono text-slate-500">10.0.0.2</span>
                    </div>

                  </div>

                  {/* Link lines representation */}
                  <div className="col-span-1 flex items-center justify-center">
                    <div className={`h-0.5 w-full transition-colors duration-500 ${simStep >= 4 ? 'bg-emerald-500' : 'bg-slate-800'}`} />
                  </div>

                  {/* LAN COTONOU (Right) */}
                  <div className="col-span-3 flex flex-col items-center space-y-6">
                    <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      LAN Cotonou (192.168.2.0/24)
                    </span>

                    {/* Switch Cotonou */}
                    <div className={`p-2 bg-slate-950 border border-slate-850 rounded-xl flex flex-col items-center w-20 ${
                      simStep === 5 ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950' : ''
                    }`}>
                      <Server className="w-5 h-5 text-slate-400" />
                      <span className="text-[8px] font-bold uppercase text-slate-500 mt-1">SW Cotonou</span>
                    </div>

                    {/* Server & Client C */}
                    <div className="flex flex-col space-y-3">
                      <div className={`p-2 border rounded-xl text-center transition-all ${
                        pingDest === 'cotonou_srv' ? 'bg-emerald-500/10 border-emerald-500' : 'bg-slate-950 border-slate-850'
                      } ${simStep === 6 && pingDest === 'cotonou_srv' ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950' : ''}`}>
                        <div className="text-[10px] font-bold text-slate-200">Serveur Web</div>
                        <div className="text-[8px] font-mono text-slate-500">192.168.2.10</div>
                      </div>
                      <div className={`p-2 border rounded-xl text-center transition-all ${
                        pingDest === 'cotonou_c' ? 'bg-emerald-500/10 border-emerald-500' : 'bg-slate-950 border-slate-850'
                      } ${simStep === 6 && pingDest === 'cotonou_c' ? 'scale-105 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-950' : ''}`}>
                        <div className="text-[10px] font-bold text-slate-200">Client C</div>
                        <div className="text-[8px] font-mono text-slate-500">192.168.2.20</div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Simulator Status Overlay */}
                {simStatus !== 'none' && (
                  <div className="mt-4 p-3.5 rounded-xl flex items-center justify-between text-xs font-bold uppercase tracking-wider border transition-all duration-300 animate-fade-in">
                    {simStatus === 'success' && (
                      <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 w-full justify-between p-1 rounded-lg">
                        <span className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Simulation réussie : Ping success rate is 100% (5/5)</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">OSPF actif</span>
                      </div>
                    )}
                    {simStatus === 'failed' && (
                      <div className="flex items-center space-x-2 text-red-400 bg-red-500/10 border border-red-500/20 w-full justify-between p-1 rounded-lg">
                        <span className="flex items-center space-x-1.5">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Échec du Ping : Destination Host Unreachable (Aucune Route)</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">Configurer le Routage</span>
                      </div>
                    )}
                    {simStatus === 'filtered' && (
                      <div className="flex items-center space-x-2 text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 w-full justify-between p-1 rounded-lg">
                        <span className="flex items-center space-x-1.5">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Paquet filtré : Bloqué par l'ACL du pare-feu WAN</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">Vérifier les ACLs</span>
                      </div>
                    )}
                  </div>
                )}

              </div>

              {/* Cisco Debug Logs terminal */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="bg-slate-900/60 px-4 py-2.5 flex items-center justify-between border-b border-slate-900">
                  <span className="text-[10px] font-mono text-slate-400">CLI Routeur Cisco WAN / Cisco IOS v16.9</span>
                  <span className="w-4" />
                </div>
                <div className="p-5 font-mono text-[11px] h-44 overflow-y-auto bg-slate-950 text-emerald-500 text-left space-y-1">
                  {simLogs.map((log, i) => (
                    <p key={i} className={
                      log.includes('SUCCESS') ? 'text-emerald-400 font-bold border-t border-emerald-900/40 pt-1' :
                      log.includes('ALERTE') || log.includes('ERREUR') ? 'text-red-400 font-bold' : 'text-slate-400'
                    }>
                      {log}
                    </p>
                  ))}
                  {isSimulating && (
                    <span className="inline-block w-1.5 h-3 bg-emerald-500 animate-pulse ml-1" />
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 3: ECOMAP BENIN (ENVIRONMENTAL GIS) */}
        {activeTab === 'ecomap' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left control panel & Interactive Map */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Vector style Interactive Map of Benin */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center space-x-2">
                      <Compass className="w-5 h-5 text-teal-400" />
                      <span>Portail SIG : EcoMap Bénin</span>
                    </h3>
                    <p className="text-[10px] text-slate-500">Cliquez sur les régions de la carte pour charger les indicateurs environnementaux.</p>
                  </div>

                  {/* Map layers toggles */}
                  <div className="flex gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl shrink-0">
                    {[
                      { id: 'climat', label: 'Climatologie' },
                      { id: 'hydro', label: 'Hydrographie' },
                      { id: 'risk', label: 'Risques SIG' }
                    ].map(overlay => (
                      <button
                        key={overlay.id}
                        onClick={() => setMapOverlay(overlay.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                          mapOverlay === overlay.id
                            ? 'bg-teal-500 text-slate-950 font-extrabold shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {overlay.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Graphical Canvas Representing Benin Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-slate-900/40 border border-slate-850 rounded-xl p-4 min-h-[280px]">
                  
                  {/* Interactive Map Illustration */}
                  <div className="sm:col-span-5 flex flex-col items-center relative py-6 bg-slate-950/50 border border-slate-850/40 rounded-xl">
                    
                    {/* Benin Map Regions */}
                    <div className="w-28 h-64 flex flex-col justify-between relative">
                      {/* North */}
                      <button
                        onClick={() => setSelectedRegion('nord')}
                        className={`w-full h-20 rounded-t-xl border transition-all flex flex-col items-center justify-center relative ${
                          selectedRegion === 'nord'
                            ? 'bg-teal-500/20 border-teal-400 text-teal-300 font-bold'
                            : 'bg-slate-900/50 border-slate-800 hover:bg-slate-850 text-slate-500'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider">Bénin Nord</span>
                        <span className="text-[8px] text-slate-500 mt-0.5">Kandi / Parakou</span>
                        {mapOverlay === 'climat' && <span className="absolute bottom-1 right-2 text-[9px] text-amber-400">30.2°C</span>}
                        {mapOverlay === 'hydro' && <span className="absolute bottom-1 right-2 text-[9px] text-blue-400">20 m³/s</span>}
                        {mapOverlay === 'risk' && <span className="absolute bottom-1 right-2 text-[9px] text-red-400">Feu ★★★</span>}
                      </button>

                      {/* Centre */}
                      <button
                        onClick={() => setSelectedRegion('centre')}
                        className={`w-full h-16 border-y transition-all flex flex-col items-center justify-center relative ${
                          selectedRegion === 'centre'
                            ? 'bg-teal-500/20 border-teal-400 text-teal-300 font-bold'
                            : 'bg-slate-900/50 border-slate-800 hover:bg-slate-850 text-slate-500'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider">Bénin Centre</span>
                        <span className="text-[8px] text-slate-500 mt-0.5">Dassa / Zou</span>
                        {mapOverlay === 'climat' && <span className="absolute bottom-1 right-2 text-[9px] text-amber-400">28.8°C</span>}
                        {mapOverlay === 'hydro' && <span className="absolute bottom-1 right-2 text-[9px] text-blue-400">45 m³/s</span>}
                        {mapOverlay === 'risk' && <span className="absolute bottom-1 right-2 text-[9px] text-red-400">Séch. ★★</span>}
                      </button>

                      {/* Sud */}
                      <button
                        onClick={() => setSelectedRegion('sud')}
                        className={`w-full h-24 rounded-b-xl border transition-all flex flex-col items-center justify-center relative ${
                          selectedRegion === 'sud'
                            ? 'bg-teal-500/20 border-teal-400 text-teal-300 font-bold'
                            : 'bg-slate-900/50 border-slate-800 hover:bg-slate-850 text-slate-500'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider font-bold">Bénin Sud</span>
                        <span className="text-[8px] text-slate-400 mt-0.5 font-bold">Calavi / Cotonou</span>
                        {mapOverlay === 'climat' && <span className="absolute bottom-1 right-2 text-[9px] text-emerald-400 font-bold">27.5°C</span>}
                        {mapOverlay === 'hydro' && <span className="absolute bottom-1 right-2 text-[9px] text-blue-400 font-bold">120 m³/s</span>}
                        {mapOverlay === 'risk' && <span className="absolute bottom-1 right-2 text-[9px] text-red-400 font-bold">Inond. ★★★</span>}
                      </button>
                    </div>
                  </div>

                  {/* Analytics info panels depending on selectRegion & mapOverlay */}
                  <div className="sm:col-span-7 space-y-4 text-xs">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                        <h5 className="font-bold text-white text-sm">{regionsData[selectedRegion].name}</h5>
                        <span className="text-[10px] text-teal-400 font-extrabold uppercase tracking-wider">Actif</span>
                      </div>

                      {/* CLIMATOLOGY DATA */}
                      {mapOverlay === 'climat' && (
                        <div className="space-y-2 animate-fade-in">
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-slate-500 block text-[9px]">Temp. Moyenne</span>
                              <span className="font-bold text-white text-xs">{regionsData[selectedRegion].climat.temp}</span>
                            </div>
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-slate-500 block text-[9px]">Précipitations</span>
                              <span className="font-bold text-white text-xs">{regionsData[selectedRegion].climat.rain}</span>
                            </div>
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-slate-500 block text-[9px]">Humidité rel.</span>
                              <span className="font-bold text-white text-xs">{regionsData[selectedRegion].climat.hum}</span>
                            </div>
                          </div>
                          <p className="text-[10.5px] text-slate-400 leading-relaxed bg-slate-900/35 p-2.5 rounded-lg border border-slate-900">
                            {regionsData[selectedRegion].climat.desc}
                          </p>
                        </div>
                      )}

                      {/* HYDROGRAPHY DATA */}
                      {mapOverlay === 'hydro' && (
                        <div className="space-y-2 animate-fade-in">
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-slate-500 block text-[9px]">Hauteur d'Eau</span>
                              <span className="font-bold text-blue-400 text-xs">{regionsData[selectedRegion].hydro.level}</span>
                            </div>
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-slate-500 block text-[9px]">Débit moyen</span>
                              <span className="font-bold text-blue-400 text-xs">{regionsData[selectedRegion].hydro.flow}</span>
                            </div>
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-slate-500 block text-[9px]">Risque de crue</span>
                              <span className="font-bold text-red-400 text-[10px]">{selectedRegion === 'sud' ? 'Élevé' : 'Faible'}</span>
                            </div>
                          </div>
                          <p className="text-[10.5px] text-slate-400 leading-relaxed bg-slate-900/35 p-2.5 rounded-lg border border-slate-900">
                            {regionsData[selectedRegion].hydro.desc}
                          </p>
                        </div>
                      )}

                      {/* ENVIRONMENTAL RISKS DATA */}
                      {mapOverlay === 'risk' && (
                        <div className="space-y-2 animate-fade-in">
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Matrice des Risques Environnementaux :</span>
                          <div className="space-y-2">
                            {regionsData[selectedRegion].risques.map((risk, i) => (
                              <div key={i} className="flex items-center justify-between bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                                <div>
                                  <div className="font-bold text-slate-200">{risk.name}</div>
                                  <div className="text-[10px] text-slate-500 mt-0.5">{risk.desc}</div>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                                  risk.level === 'Critique' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                  risk.level === 'Élevé' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                  'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                }`}>
                                  {risk.level}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Next.js & Laravel Backend Code Viewer */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                
                {/* Code Viewer Header */}
                <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-slate-900">
                  <div className="flex items-center space-x-2">
                    <Database className="w-4 h-4 text-teal-400" />
                    <span className="text-xs font-extrabold uppercase text-slate-300">Code Source Back-End</span>
                  </div>

                  {/* Switch framework tabs */}
                  <div className="flex bg-slate-950 border border-slate-850 p-0.5 rounded-lg">
                    <button
                      onClick={() => setGisCodeTab('next')}
                      className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${
                        gisCodeTab === 'next'
                          ? 'bg-teal-500 text-slate-950 font-extrabold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Next.js API
                    </button>
                    <button
                      onClick={() => setGisCodeTab('laravel')}
                      className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${
                        gisCodeTab === 'laravel'
                          ? 'bg-teal-500 text-slate-950 font-extrabold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Laravel controller
                    </button>
                  </div>
                </div>

                {/* Code display block */}
                <div className="p-4 font-mono text-[9.5px] h-[320px] overflow-y-auto bg-slate-950 text-slate-300 text-left border-b border-slate-900 scrollbar-thin scrollbar-thumb-slate-850">
                  <pre className="bg-transparent select-all p-1">
                    {gisCodeTab === 'next' ? nextCodeSnippet : laravelCodeSnippet}
                  </pre>
                </div>

                {/* Framework Integration detail */}
                <div className="p-4 bg-slate-900/20 flex items-start space-x-3 text-left">
                  <FileCode className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300">
                      Intégration {gisCodeTab === 'next' ? 'Next.js (SSR/API)' : 'Laravel (Eloquent / MVC)'}
                    </span>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      {gisCodeTab === 'next' 
                        ? 'Les routes d\'API autonomes de NextJS garantissent une récupération de données cartographiques asynchrones sécurisées en temps réel, couplées à du Server-side Rendering pour un référencement optimal.'
                        : 'L\'architecture Laravel exploite les Controllers orientés ressources et l\'ORM Eloquent pour gérer la base de données hydrographique côtière avec des transactions et mécanismes de validation robustes.'}
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </section>
    </div>
  );
};
