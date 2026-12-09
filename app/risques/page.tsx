"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Plus, Search, Pencil, Trash2, ShieldAlert, ClipboardCheck } from "lucide-react";
import styles from "./risques.module.css";

type Risk = {
 id:string; project:string; title:string; category:string; description:string;
 probability:number|null; impact:number|null; mitigation:string; contingency:string;
 owner:string; dueDate:string; status:"Identifié"|"Mesure en cours"|"Surveillé"|"Clos";
 source:string; evidence:string; updatedAt:string;
};
const initial:Risk[]=[
 {id:"RSK-DEMO-001",project:"AS-001 · Ouvrage hydraulique",title:"Retard d'approvisionnement en matériaux",category:"Logistique",description:"Risque fictif de retard de livraison pouvant décaler le calendrier des travaux.",probability:4,impact:4,mitigation:"Identifier des fournisseurs alternatifs et suivre les commandes.",contingency:"Réviser le séquencement des travaux après analyse des impacts.",owner:"Responsable fictif du projet",dueDate:"2026-12-20",status:"Mesure en cours",source:"Registre fictif des risques",evidence:"DEMO-RSK-001",updatedAt:"2026-12-05"},
 {id:"RSK-DEMO-002",project:"AS-003 · Infrastructures scolaires",title:"Disponibilité limitée de la main-d'œuvre qualifiée",category:"Ressources humaines",description:"Exemple illustratif d'une contrainte susceptible d'affecter la qualité et les délais.",probability:3,impact:3,mitigation:"Planifier les besoins de compétences et les disponibilités.",contingency:"Adapter le calendrier et documenter les arbitrages.",owner:"Structure porteuse fictive",dueDate:"2026-12-28",status:"Identifié",source:"Note fictive de suivi",evidence:"DEMO-RSK-002",updatedAt:"2026-12-04"},
 {id:"RSK-DEMO-003",project:"AS-004 · Piste rurale",title:"Difficulté d'accès au site en saison des pluies",category:"Environnement / climat",description:"Risque hypothétique à confirmer par les acteurs et les données de terrain.",probability:null,impact:4,mitigation:"Documenter les périodes d'accès et les conditions du site.",contingency:"Réévaluer les modalités d'intervention avec les parties concernées.",owner:"Service technique à confirmer",dueDate:"",status:"Surveillé",source:"Non renseignée",evidence:"Non renseignée",updatedAt:"2026-12-02"}
];
type FormRisk=Omit<Risk,"id">;
const blank=():FormRisk=>({project:"",title:"",category:"Technique",description:"",probability:null,impact:null,mitigation:"",contingency:"",owner:"",dueDate:"",status:"Identifié",source:"",evidence:"",updatedAt:new Date().toISOString().slice(0,10)});
const score=(r:Risk)=>r.probability===null||r.impact===null?null:r.probability*r.impact;
const level=(s:number|null)=>s===null?"Non évalué":s>=16?"Critique":s>=10?"Élevé":s>=5?"Modéré":"Faible";
export default function RisksPage(){
 const [items,setItems]=useState<Risk[]>(initial),[query,setQuery]=useState(""),[filter,setFilter]=useState("Tous"),[editing,setEditing]=useState<string|null>(null),[form,setForm]=useState<FormRisk>(blank()),[open,setOpen]=useState(false);
 const visible=useMemo(()=>items.filter(r=>(filter==="Tous"||r.status===filter)&&(r.project+r.title+r.category+r.owner).toLowerCase().includes(query.toLowerCase())),[items,filter,query]);
 const startNew=()=>{setEditing(null);setForm(blank());setOpen(true)};
 const startEdit=(r:Risk)=>{const{id,...rest}=r;setEditing(id);setForm(rest);setOpen(true)};
 const set=(k:keyof FormRisk,v:string|number|null)=>setForm(f=>({...f,[k]:v}));
 const save=(ev:React.FormEvent)=>{ev.preventDefault();if(!form.project.trim()||!form.title.trim()||!form.category.trim()||!form.description.trim()||!form.mitigation.trim()||!form.contingency.trim()||!form.owner.trim()||!form.source.trim()||!form.evidence.trim())return;if((form.probability!==null&&(form.probability<1||form.probability>5))||(form.impact!==null&&(form.impact<1||form.impact>5)))return;const item={...form,updatedAt:new Date().toISOString().slice(0,10)};if(editing)setItems(old=>old.map(r=>r.id===editing?{...item,id:editing}:r));else setItems(old=>[{...item,id:"RSK-DEMO-"+String(Date.now()).slice(-6)},...old]);setOpen(false);setEditing(null);setForm(blank())};
 const remove=(id:string)=>{if(window.confirm("Supprimer cet élément fictif du registre ?"))setItems(old=>old.filter(r=>r.id!==id))};
 const counts={critical:items.filter(r=>score(r)!==null&&score(r)!>=16&&r.status!=="Clos").length,high:items.filter(r=>score(r)!==null&&score(r)!>=10&&score(r)!<16&&r.status!=="Clos").length,unknown:items.filter(r=>score(r)===null&&r.status!=="Clos").length};
 return <main className={styles.page}>
  <header className={styles.header}><Link href="/" className={styles.back}><ArrowLeft size={16}/> Tableau de bord</Link><span className={styles.demo}>DÉMONSTRATION · DONNÉES FICTIVES</span></header>
  <div className={styles.heading}><div><div className={styles.eyebrow}>TERRAVISION · ALI-SABIEH</div><h1>Gestion des risques et contraintes</h1><p>Identifier, évaluer, traiter et suivre les événements susceptibles d'affecter les projets.</p></div><button className={styles.primary} onClick={startNew}><Plus size={17}/> Ajouter un risque</button></div>
  <div className={styles.warning}><AlertTriangle size={18}/><span><b>Prototype de démonstration.</b> Les exemples sont fictifs et conservés temporairement dans le navigateur. Ne saisissez aucune donnée administrative réelle.</span></div>
  <section className={styles.guide}><div><b>Évaluation de criticité</b><p>Probabilité (1 à 5) × impact (1 à 5). Le score est indicatif : les seuils doivent être validés lors du diagnostic et adaptés au contexte du projet.</p></div><div><b>Risque et contrainte</b><p>Le risque est un événement incertain. La contrainte est une difficulté déjà présente. Documenter le fait observé sans le présenter automatiquement comme un risque.</p></div><div><b>Traitement</b><p>Prévention, mesure corrective ou solution de repli, responsable et échéance doivent être documentés séparément.</p></div></section>
  <section className={styles.kpis}><div><small>Risques critiques ouverts</small><b>{counts.critical}</b></div><div><small>Risques élevés ouverts</small><b>{counts.high}</b></div><div><small>Évaluations incomplètes</small><b>{counts.unknown}</b></div><div><small>Éléments au registre</small><b>{items.length}</b></div></section>
  <section className={styles.toolbar}><div className={styles.search}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher projet, risque, responsable..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>Tous</option><option>Identifié</option><option>Mesure en cours</option><option>Surveillé</option><option>Clos</option></select><span className={styles.count}>{visible.length} élément(s)</span></section>
  {open&&<form className={styles.form} onSubmit={save}><div className={styles.formHead}><h2>{editing?"Modifier l'élément":"Nouvel élément de risque ou contrainte"}</h2><button type="button" className={styles.cancel} onClick={()=>setOpen(false)}>Fermer</button></div><div className={styles.fields}>
   <label>Projet concerné *<input value={form.project} onChange={e=>set("project",e.target.value)} required/></label>
   <label>Intitulé *<input value={form.title} onChange={e=>set("title",e.target.value)} required/></label>
   <label>Nature / catégorie *<select value={form.category} onChange={e=>set("category",e.target.value)}>{["Technique","Financière","Calendrier","Institutionnelle","Logistique","Ressources humaines","Environnement / climat","Sociale","Sécuritaire","Autre"].map(v=><option key={v}>{v}</option>)}</select></label>
   <label className={styles.full}>Description factuelle *<textarea rows={2} value={form.description} onChange={e=>set("description",e.target.value)} required/></label>
   <label>Probabilité (1–5)<select value={form.probability??""} onChange={e=>set("probability",e.target.value===""?null:Number(e.target.value))}><option value="">Non évaluée</option>{[1,2,3,4,5].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
   <label>Impact (1–5)<select value={form.impact??""} onChange={e=>set("impact",e.target.value===""?null:Number(e.target.value))}><option value="">Non évalué</option>{[1,2,3,4,5].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
   <label>Mesure de prévention / réduction *<textarea rows={2} value={form.mitigation} onChange={e=>set("mitigation",e.target.value)} required/></label>
   <label>Mesure de repli / correction *<textarea rows={2} value={form.contingency} onChange={e=>set("contingency",e.target.value)} required/></label>
   <label>Responsable du suivi *<input value={form.owner} onChange={e=>set("owner",e.target.value)} required/></label>
   <label>Échéance<input type="date" value={form.dueDate} onChange={e=>set("dueDate",e.target.value)}/></label>
   <label>État de traitement<select value={form.status} onChange={e=>set("status",e.target.value as Risk["status"])}>{["Identifié","Mesure en cours","Surveillé","Clos"].map(v=><option key={v}>{v}</option>)}</select></label>
   <label>Source de l'information *<input value={form.source} onChange={e=>set("source",e.target.value)} required/></label>
   <label>Référence justificative *<input value={form.evidence} onChange={e=>set("evidence",e.target.value)} required/></label>
  </div><div className={styles.formFoot}><span>* Champs obligatoires. Les seuils de criticité restent indicatifs.</span><button className={styles.primary} type="submit">Enregistrer</button></div></form>}
  <section className={styles.list}>{visible.map(r=>{const s=score(r);return <article className={styles.card} key={r.id}><div className={styles.cardTop}><div><span className={styles.code}>{r.id} · {r.category}</span><h2>{r.title}</h2><p>{r.project}</p></div><span className={styles.status}>{r.status}</span></div><p className={styles.description}>{r.description}</p><div className={styles.metrics}><div><small>Probabilité</small><b>{r.probability??"Non évaluée"}</b></div><div><small>Impact</small><b>{r.impact??"Non évalué"}</b></div><div><small>Score indicatif</small><b>{s??"Non calculé"}</b></div><div><small>Criticité</small><b>{level(s)}</b></div></div><div className={styles.responses}><div><small>Prévention / réduction</small><p>{r.mitigation}</p></div><div><small>Repli / correction</small><p>{r.contingency}</p></div></div><div className={styles.meta}><span>Responsable : {r.owner}</span><span>Échéance : {r.dueDate||"Non renseignée"}</span><span>Source : {r.source}</span><span>Justificatif : {r.evidence}</span><span>Mis à jour : {r.updatedAt}</span></div><div className={styles.actions}><button onClick={()=>startEdit(r)}><Pencil size={14}/> Modifier</button><button onClick={()=>remove(r.id)}><Trash2 size={14}/> Supprimer</button></div></article>})}{visible.length===0&&<div className={styles.empty}>Aucun élément ne correspond à la recherche.</div>}</section>
  <footer className={styles.footer}>TERRAVISION – Ali-Sabieh · Prototype académique et fonctionnel · Aucune donnée réelle</footer>
 </main>
}
