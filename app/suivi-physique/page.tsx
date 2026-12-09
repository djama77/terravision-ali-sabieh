"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, ClipboardCheck, FileText, Plus, Search, Pencil, Trash2, AlertTriangle } from "lucide-react";
import styles from "./suivi-physique.module.css";

type Entry = {
  id: string; project: string; activity: string; deliverable: string; unit: string;
  planned: number | null; completed: number | null; period: string; date: string;
  source: string; evidence: string; responsible: string; observation: string;
  validation: "Brouillon" | "Soumis" | "Retourné";
};
const initial: Entry[] = [
  { id:"PHY-DEMO-001", project:"AS-001 · Ouvrage hydraulique", activity:"Travaux de réhabilitation", deliverable:"Ouvrage remis en état", unit:"ouvrage", planned:1, completed:0.6, period:"2026-T4", date:"2026-12-01", source:"Rapport fictif de chantier", evidence:"DEMO-PJ-001", responsible:"Service de l'hydraulique", observation:"Exemple fictif : réalisation partielle.", validation:"Soumis" },
  { id:"PHY-DEMO-002", project:"AS-003 · Infrastructures scolaires", activity:"Réfection des salles", deliverable:"Salles de classe réhabilitées", unit:"salle", planned:8, completed:3, period:"2026-T4", date:"2026-12-03", source:"Fiche fictive de suivi", evidence:"DEMO-PJ-002", responsible:"Service de l'éducation", observation:"Données illustratives uniquement.", validation:"Brouillon" },
  { id:"PHY-DEMO-003", project:"AS-004 · Piste rurale", activity:"Traitement de la piste", deliverable:"Longueur traitée", unit:"km", planned:12, completed:null, period:"2026-T4", date:"2026-12-04", source:"Non renseignée", evidence:"Non renseignée", responsible:"Service de l'équipement", observation:"Quantité réalisée non disponible : aucun taux calculé.", validation:"Retourné" },
];
const blank = (): Omit<Entry,"id"> => ({ project:"", activity:"", deliverable:"", unit:"", planned:null, completed:null, period:"", date:new Date().toISOString().slice(0,10), source:"", evidence:"", responsible:"", observation:"", validation:"Brouillon" });
const fmt = (n:number|null, unit:string) => n === null ? "Non renseigné" : new Intl.NumberFormat("fr-FR",{maximumFractionDigits:2}).format(n) + " " + unit;
function rate(e:Entry): number|null { if(e.planned === null || e.completed === null || e.planned <= 0 || !e.unit.trim()) return null; return e.completed/e.planned*100; }

export default function SuiviPhysiquePage() {
  const [entries,setEntries] = useState<Entry[]>(initial);
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("Toutes");
  const [editing,setEditing] = useState<string|null>(null);
  const [form,setForm] = useState<Omit<Entry,"id">>(blank());
  const [showForm,setShowForm] = useState(false);
  const visible = useMemo(()=>entries.filter(e=>(filter==="Toutes"||e.validation===filter) && (e.project+e.activity+e.deliverable+e.responsible+e.period).toLowerCase().includes(query.toLowerCase())),[entries,filter,query]);
  const startNew = () => { setEditing(null); setForm(blank()); setShowForm(true); };
  const startEdit = (e:Entry) => { const {id,...rest}=e; setEditing(id); setForm(rest); setShowForm(true); };
  const update = (key:keyof Omit<Entry,"id">, value:string|number|null) => setForm(f=>({...f,[key]:value}));
  const save = (ev:React.FormEvent) => {
    ev.preventDefault();
    if(!form.project.trim()||!form.activity.trim()||!form.deliverable.trim()||!form.unit.trim()||!form.period.trim()||!form.date||!form.source.trim()||!form.evidence.trim()||!form.responsible.trim()) return;
    if((form.planned!==null&&form.planned<0)||(form.completed!==null&&form.completed<0)) return;
    if(form.planned!==null&&form.planned===0) return;
    if(editing) setEntries(old=>old.map(e=>e.id===editing?{...form,id:editing}:e));
    else setEntries(old=>[{...form,id:"PHY-DEMO-"+String(Date.now()).slice(-6)},...old]);
    setShowForm(false); setEditing(null); setForm(blank());
  };
  const remove = (id:string) => { if(window.confirm("Supprimer cette mise à jour de démonstration ?")) setEntries(old=>old.filter(e=>e.id!==id)); };
  return <main className={styles.page}>
    <header className={styles.header}><Link href="/" className={styles.back}><ArrowLeft size={16}/> Tableau de bord</Link><span className={styles.demo}>DÉMONSTRATION · DONNÉES FICTIVES</span></header>
    <div className={styles.heading}><div><div className={styles.eyebrow}>TERRAVISION · ALI-SABIEH</div><h1>Suivi physique des réalisations</h1><p>Documenter les livrables et l'avancement matériel des projets, période par période.</p></div><button className={styles.primary} onClick={startNew}><Plus size={17}/> Nouvelle mise à jour</button></div>
    <div className={styles.warning}><AlertTriangle size={18}/><span><b>Prototype de démonstration.</b> Les exemples sont fictifs et conservés temporairement dans le navigateur. Ne saisissez aucune donnée administrative réelle.</span></div>
    <section className={styles.rules}><div><b>Règle de calcul</b><p>Le taux = quantité réalisée ÷ quantité prévue × 100, uniquement si les deux quantités et l'unité sont renseignées et comparables pour la même période.</p></div><div><b>À ne pas confondre</b><p>L'avancement physique décrit les réalisations. Le statut de validation indique seulement le traitement de la mise à jour.</p></div><div><b>Données manquantes</b><p>Une valeur inconnue reste « Non renseigné » ; elle n'est jamais assimilée à zéro.</p></div></section>
    <section className={styles.toolbar}><div className={styles.search}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher projet, activité, livrable..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>Toutes</option><option>Brouillon</option><option>Soumis</option><option>Retourné</option></select><span className={styles.count}>{visible.length} mise(s) à jour</span></section>
    {showForm&&<form className={styles.form} onSubmit={save}><div className={styles.formHead}><h2>{editing?"Modifier la mise à jour":"Nouvelle mise à jour physique"}</h2><button type="button" className={styles.cancel} onClick={()=>setShowForm(false)}>Fermer</button></div><div className={styles.fields}>
      <label>Projet *<input value={form.project} onChange={e=>update("project",e.target.value)} placeholder="Code et intitulé du projet" required/></label>
      <label>Activité / composante *<input value={form.activity} onChange={e=>update("activity",e.target.value)} required/></label>
      <label>Livrable / réalisation *<input value={form.deliverable} onChange={e=>update("deliverable",e.target.value)} required/></label>
      <label>Unité de mesure *<input value={form.unit} onChange={e=>update("unit",e.target.value)} placeholder="km, salle, ouvrage..." required/></label>
      <label>Quantité prévue<input type="number" min="0.0001" step="any" value={form.planned??""} onChange={e=>update("planned",e.target.value===""?null:Number(e.target.value))} placeholder="Non renseignée"/></label>
      <label>Quantité réalisée<input type="number" min="0" step="any" value={form.completed??""} onChange={e=>update("completed",e.target.value===""?null:Number(e.target.value))} placeholder="Non renseignée"/></label>
      <label>Période de référence *<input value={form.period} onChange={e=>update("period",e.target.value)} placeholder="Ex. 2026-T4" required/></label>
      <label>Date de mise à jour *<input type="date" value={form.date} onChange={e=>update("date",e.target.value)} required/></label>
      <label>Structure responsable *<input value={form.responsible} onChange={e=>update("responsible",e.target.value)} required/></label>
      <label>Source de l'information *<input value={form.source} onChange={e=>update("source",e.target.value)} required/></label>
      <label>Référence de la pièce justificative *<input value={form.evidence} onChange={e=>update("evidence",e.target.value)} placeholder="Référence ou identifiant du document" required/></label>
      <label>État de traitement<select value={form.validation} onChange={e=>update("validation",e.target.value)}><option>Brouillon</option><option>Soumis</option><option>Retourné</option></select></label>
      <label className={styles.full}>Observation<textarea value={form.observation} onChange={e=>update("observation",e.target.value)} rows={3}/></label>
    </div><div className={styles.formFoot}><span>* Champs obligatoires. La validation institutionnelle n'est pas disponible dans ce prototype.</span><button className={styles.primary} type="submit">Enregistrer la démonstration</button></div></form>}
    <section className={styles.list}>{visible.map(e=>{const r=rate(e);return <article className={styles.card} key={e.id}><div className={styles.cardTop}><div><span className={styles.code}>{e.id} · {e.period}</span><h2>{e.deliverable}</h2><p>{e.project} · {e.activity}</p></div><span className={styles.status}>{e.validation}</span></div><div className={styles.stats}><div><small>Quantité prévue</small><b>{fmt(e.planned,e.unit)}</b></div><div><small>Quantité réalisée</small><b>{fmt(e.completed,e.unit)}</b></div><div><small>Taux physique indicatif</small><b>{r===null?"Non calculable":r.toLocaleString("fr-FR",{maximumFractionDigits:1})+" %"}</b></div><div><small>Date de mise à jour</small><b>{e.date}</b></div></div>{r!==null&&r>100&&<p className={styles.overrun}>Le réalisé dépasse le prévu ({r.toLocaleString("fr-FR",{maximumFractionDigits:1)} %) : vérifier la cible, la période et la méthode.</p>}<div className={styles.meta}><span><FileText size={14}/> Source : {e.source}</span><span><ClipboardCheck size={14}/> Justificatif : {e.evidence}</span><span>Responsable : {e.responsible}</span></div>{e.observation&&<p className={styles.observation}>{e.observation}</p>}<div className={styles.actions}><button onClick={()=>startEdit(e)}><Pencil size={14}/> Modifier</button><button onClick={()=>remove(e.id)}><Trash2 size={14}/> Supprimer</button></div></article>})}{visible.length===0&&<div className={styles.empty}>Aucune mise à jour ne correspond à la recherche.</div>}</section>
    <footer className={styles.footer}>TERRAVISION – Ali-Sabieh · Prototype académique et fonctionnel · Aucune donnée réelle</footer>
  </main>;
}
