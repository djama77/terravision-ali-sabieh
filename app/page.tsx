"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowDownToLine, BarChart3, Bell, BriefcaseBusiness, CalendarDays, CheckCircle2, ChevronDown, CircleAlert, ClipboardList, FileText, FolderKanban, LayoutDashboard, MapPinned, Plus, Search, Settings2, ShieldCheck, ShieldAlert, Wallet, Users, Target } from "lucide-react";

type Project = { id: string; name: string; sector: string; locality: string; status: string; progress: number; budget: number | null; spent: number | null; lead: string };
const demoProjects: Project[] = [
  { id: "AS-001", name: "Réhabilitation d'un ouvrage hydraulique", sector: "Eau", locality: "Assamo", status: "En cours", progress: 62, budget: 85000000, spent: 51000000, lead: "Service de l'hydraulique" },
  { id: "AS-002", name: "Équipement d'une structure sanitaire", sector: "Santé", locality: "Ali-Sabieh-ville", status: "En cours", progress: 38, budget: 42000000, spent: 15000000, lead: "Service de la santé" },
  { id: "AS-003", name: "Amélioration des infrastructures scolaires", sector: "Éducation", locality: "Holl-Holl", status: "À démarrer", progress: 0, budget: 67000000, spent: null, lead: "Service de l'éducation" },
  { id: "AS-004", name: "Aménagement d'une piste rurale", sector: "Infrastructures", locality: "Ali-Addé", status: "En retard", progress: 44, budget: 120000000, spent: 72000000, lead: "Service de l'équipement" },
];
const money = (n: number | null) => n === null ? "Non renseigné" : new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n) + " FDJ";
const nav = [
  { label: "Vue d'ensemble", icon: LayoutDashboard },
  { label: "Projets", icon: FolderKanban },
  { label: "Planification", icon: CalendarDays },
  { label: "Coordination institutionnelle", icon: Users },
  { label: "Suivi financier", icon: Wallet },
  { label: "Suivi physique", icon: Activity },
  { label: "Risques et contraintes", icon: ShieldAlert },
  { label: "Indicateurs & suivi-évaluation", icon: Target },
  { label: "Cartographie", icon: MapPinned },
  { label: "Rapports", icon: FileText },
];
export default function Home() {
  const [active, setActive] = useState("Vue d'ensemble");
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("Tous les secteurs");
  const projects = useMemo(() => demoProjects.filter(p => (sector === "Tous les secteurs" || p.sector === sector) && (p.name + p.locality + p.id).toLowerCase().includes(query.toLowerCase())), [query, sector]);
  const totalBudget = demoProjects.reduce((s, p) => s + (p.budget ?? 0), 0);
  const knownSpent = demoProjects.reduce((s, p) => s + (p.spent ?? 0), 0);
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">T</div><div><strong>TERRAVISION</strong><span>ALI-SABIEH · DJIBOUTI</span></div></div>
      <div className="side-label">ESPACE RÉGIONAL</div>
      <nav>{nav.map(item => item.label === "Projets" ? <Link key={item.label} href="/projects" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Planification" ? <Link key={item.label} href="/planning" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Coordination institutionnelle" ? <Link key={item.label} href="/coordination" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Suivi financier" ? <Link key={item.label} href="/finance" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Suivi physique" ? <Link key={item.label} href="/suivi-physique" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Risques et contraintes" ? <Link key={item.label} href="/risques" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Indicateurs & suivi-évaluation" ? <Link key={item.label} href="/indicateurs" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Cartographie" ? <Link key={item.label} href="/cartographie" className="nav-item"><item.icon size={18}/>{item.label}</Link> : item.label === "Rapports" ? <Link key={item.label} href="/reporting" className="nav-item"><item.icon size={18}/>{item.label}</Link> : <button key={item.label} onClick={() => setActive(item.label)} className={active === item.label ? "nav-item active" : "nav-item"}><item.icon size={18}/>{item.label}</button>)}</nav>
      <div className="sidebar-bottom"><div className="user-avatar">AR</div><div className="user-meta"><b>Administrateur régional</b><span>Accès démonstration</span></div><Settings2 size={17}/></div>
    </aside>
    <section className="main">
      <header className="topbar"><div className="breadcrumb">Région d'Ali-Sabieh <span>/</span> {active}</div><div className="top-actions"><span className="demo-pill">MODE DÉMONSTRATION</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button><div className="profile">AR</div></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">PILOTAGE DU DÉVELOPPEMENT RÉGIONAL</div><h1>{active}</h1><p>Suivez les projets, les ressources et les résultats de la région en un seul endroit.</p></div><Link href="/projects" className="primary-btn"><Plus size={17}/> Nouveau projet</Link></div>
        <div className="notice"><CircleAlert size={17}/><span><b>Données fictives de démonstration.</b> Les chiffres affichés servent à illustrer le prototype et ne décrivent pas la situation réelle de la région.</span></div>
        <div className="metrics">
          <Metric icon={<BriefcaseBusiness/>} label="Projets enregistrés" value="04" note="Jeu de démonstration"/>
          <Metric icon={<CheckCircle2/>} label="Projets en cours" value="02" note="Sur 4 projets fictifs"/>
          <Metric icon={<Wallet/>} label="Budget prévisionnel" value={money(totalBudget)} note="Montants fictifs"/>
          <Metric icon={<BarChart3/>} label="Dépenses renseignées" value={money(knownSpent)} note="Données partielles"/>
        </div>
        <div className="grid-two">
          <section className="panel"><div className="panel-head"><div><h2>Avancement des projets</h2><p>Progression physique déclarée · données fictives</p></div><button className="small-select">Cette période <ChevronDown size={14}/></button></div>
            <div className="project-list">{demoProjects.map(p => <div className="project-row" key={p.id}><div className="project-info"><span className="project-id">{p.id} · {p.sector}</span><b>{p.name}</b><small>{p.locality}</small></div><div className="progress-wrap"><div className="progress-label"><b>{p.progress}%</b><span>{p.status}</span></div><div className="progress"><i style={{width: p.progress + "%"}}/></div></div></div>)}</div>
          </section>
          <section className="panel"><div className="panel-head"><div><h2>Répartition sectorielle</h2><p>Nombre de projets par secteur</p></div></div><div className="sector-bars">{[["Infrastructures",1],["Eau",1],["Santé",1],["Éducation",1]].map(([label,n])=><div className="sector-line" key={label as string}><span>{label}</span><div className="bar-track"><i style={{width: "100%"}}/></div><b>{n}</b></div>)}</div><div className="panel-foot">Répartition illustrative · à remplacer par les données validées</div></section>
        </div>
        <section className="panel table-panel"><div className="panel-head table-heading"><div><h2>Registre régional des projets</h2><p>Consultez les projets enregistrés dans le prototype.</p></div><button className="outline-btn"><ArrowDownToLine size={16}/> Exporter</button></div>
          <div className="filters"><div className="searchbox"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un projet ou une localité..."/></div><select value={sector} onChange={e=>setSector(e.target.value)}><option>Tous les secteurs</option>{["Eau","Santé","Éducation","Infrastructures"].map(s=><option key={s}>{s}</option>)}</select></div>
          <div className="table-scroll"><table><thead><tr><th>PROJET</th><th>SECTEUR</th><th>LOCALITÉ</th><th>BUDGET</th><th>AVANCEMENT</th><th>STATUT</th></tr></thead><tbody>{projects.map(p=><tr key={p.id}><td><b>{p.name}</b><small>{p.id} · {p.lead}</small></td><td>{p.sector}</td><td>{p.locality}</td><td>{money(p.budget)}</td><td><div className="table-progress">{p.progress}%<span><i style={{width:p.progress+"%"}}/></span></div></td><td><span className={"status " + (p.status==="En cours"?"green":p.status==="En retard"?"red":"gray")}>{p.status}</span></td></tr>)}</tbody></table>{projects.length===0&&<div className="empty">Aucun projet ne correspond à votre recherche.</div>}</div>
        </section>
        <footer><span>TERRAVISION · Prototype initial</span><span><ShieldCheck size={14}/> Les données réelles nécessitent validation institutionnelle.</span></footer>
      </div>
    </section>
  </main>;
}
function Metric({icon,label,value,note}:{icon:React.ReactNode;label:string;value:string;note:string}) { return <div className="metric-card"><div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-note">{note}</span></div><div className="metric-value">{value}</div><div className="metric-label">{label}</div></div>; }
