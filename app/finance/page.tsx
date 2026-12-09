"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Wallet, Plus, Search, CircleAlert, FileText, Pencil, Trash2, X, CalendarDays } from "lucide-react";
import styles from "./finance.module.css";
type Category="Budget initial"|"Budget révisé"|"Financement sécurisé"|"Engagement"|"Décaissement"|"Dépense";
type Validation="Brouillon"|"Soumis"|"Validé"|"Retourné";
type Entry={id:string;project:string;category:Category;amount:number|null;currency:string;start:string;end:string;source:string;sourceDate:string;document:string;comment:string;validation:Validation;demo:boolean};
const categories:Category[]=["Budget initial","Budget révisé","Financement sécurisé","Engagement","Décaissement","Dépense"];
const projects=[{code:"AS-001",name:"Réhabilitation d'un ouvrage hydraulique"},{code:"AS-002",name:"Équipement d'une structure sanitaire"},{code:"AS-003",name:"Amélioration des infrastructures scolaires"},{code:"AS-004",name:"Aménagement d'une piste rurale"}];
const initial:Entry[]=[
{id:"DEMO-FIN-001",project:"AS-001",category:"Budget initial",amount:85000000,currency:"DJF",start:"2026-01-01",end:"2026-12-31",source:"Document budgétaire fictif – exemple",sourceDate:"2026-01-05",document:"Référence fictive BUD-DEMO-001",comment:"Donnée illustrative uniquement.",validation:"Brouillon",demo:true},
{id:"DEMO-FIN-002",project:"AS-001",category:"Financement sécurisé",amount:60000000,currency:"DJF",start:"2026-01-01",end:"2026-12-31",source:"Convention fictive – exemple",sourceDate:"2026-02-01",document:"Convention DEMO-001",comment:"Financement présenté à titre pédagogique.",validation:"Soumis",demo:true},
{id:"DEMO-FIN-003",project:"AS-001",category:"Dépense",amount:12500000,currency:"DJF",start:"2026-10-01",end:"2026-10-31",source:"État de dépenses fictif",sourceDate:"2026-11-03",document:"Justificatif DEMO-003",comment:"Période mensuelle illustrative.",validation:"Brouillon",demo:true},
{id:"DEMO-FIN-004",project:"AS-002",category:"Engagement",amount:18000000,currency:"DJF",start:"2026-07-01",end:"2026-09-30",source:"Registre fictif des engagements",sourceDate:"2026-10-02",document:"Pièce DEMO-004",comment:"Ne constitue pas un décaissement.",validation:"Brouillon",demo:true},
{id:"DEMO-FIN-005",project:"AS-003",category:"Décaissement",amount:null,currency:"DJF",start:"2026-10-01",end:"2026-12-31",source:"Source non communiquée",sourceDate:"",document:"",comment:"Montant non renseigné : il ne vaut pas zéro.",validation:"Brouillon",demo:true}
];
const blank={project:"AS-001",category:"Budget initial" as Category,amount:"",currency:"DJF",start:"",end:"",source:"",sourceDate:"",document:"",comment:"",validation:"Brouillon" as Validation};
const money=(n:number|null,currency:string)=>n===null?"Non renseigné":new Intl.NumberFormat("fr-FR",{maximumFractionDigits:2}).format(n)+" "+currency;
export default function FinancePage(){
 const [entries,setEntries]=useState(initial),[query,setQuery]=useState(""),[category,setCategory]=useState("Toutes les catégories"),[validation,setValidation]=useState("Tous les états");
 const [modal,setModal]=useState(false),[editing,setEditing]=useState<string|null>(null),[form,setForm]=useState(blank);
 const filtered=useMemo(()=>entries.filter(e=>(category==="Toutes les catégories"||e.category===category)&&(validation==="Tous les états"||e.validation===validation)&&(e.id+e.project+e.source+e.category).toLowerCase().includes(query.toLowerCase())),[entries,category,validation,query]);
 const count=(c:Category)=>entries.filter(e=>e.category===c).length;
 const open=(e?:Entry)=>{setEditing(e?.id??null);setForm(e?{project:e.project,category:e.category,amount:e.amount===null?"":String(e.amount),currency:e.currency,start:e.start,end:e.end,source:e.source,sourceDate:e.sourceDate,document:e.document,comment:e.comment,validation:e.validation}:blank);setModal(true)};
 const save=()=>{const n=form.amount.trim()===""?null:Number(form.amount);if(!form.project||!form.start||!form.end||form.end<form.start||!form.source.trim()||(form.amount.trim()!==""&&(!Number.isFinite(n)||n!<0)))return;const item={...form,amount:n,id:editing??"DEMO-FIN-"+Date.now(),demo:true};if(editing)setEntries(v=>v.map(x=>x.id===editing?item:x));else setEntries(v=>[item,...v]);setModal(false)};
 const stateClass=(v:Validation)=>v==="Validé"?styles.valid:v==="Soumis"?styles.submitted:v==="Retourné"?styles.returned:styles.draft;
 return <main className={styles.page}>
 <header className={styles.top}><Link href="/" className={styles.back}><ArrowLeft size={16}/> Tableau de bord</Link><span className={styles.demo}>MODE DÉMONSTRATION</span></header>
 <div className={styles.content}>
 <div className={styles.heading}><div><div className={styles.eyebrow}>TERRAVISION · ALI-SABIEH</div><h1>Suivi budgétaire et financier</h1><p>Tracer les données financières des projets par catégorie, période et source.</p></div><button className={styles.primary} onClick={()=>open()}><Plus size={16}/> Nouvelle écriture</button></div>
 <div className={styles.warning}><CircleAlert size={18}/><span><b>Jeu de démonstration fictif.</b> Les montants, projets et références ci-dessous sont inventés pour tester l'interface. Ne saisissez aucune donnée financière réelle dans ce prototype.</span></div>
 <section className={styles.rule}><b>Règle de lecture :</b> budget, financement sécurisé, engagement, décaissement et dépense sont cinq catégories distinctes. Elles ne doivent pas être additionnées entre elles. Une valeur inconnue reste « Non renseignée » et n'est jamais assimilée à zéro.</section>
 <div className={styles.metrics}>
 {categories.map((c,i)=><div key={c}><span><Wallet size={16}/>{c}</span><strong>{String(count(c)).padStart(2,"0")}</strong><small>Enregistrements de démonstration</small></div>)}
 </div>
 <section className={styles.panel}>
 <div className={styles.panelHead}><div><h2>Registre des mouvements et références financières</h2><p>Chaque ligne conserve sa période, sa source et son état de validation.</p></div><span className={styles.count}>{filtered.length} ligne(s)</span></div>
 <div className={styles.filters}><div className={styles.search}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un projet, une source, une référence..."/></div><select value={category} onChange={e=>setCategory(e.target.value)}><option>Toutes les catégories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={validation} onChange={e=>setValidation(e.target.value)}><option>Tous les états</option><option>Brouillon</option><option>Soumis</option><option>Validé</option><option>Retourné</option></select></div>
 <div className={styles.tableWrap}><table><thead><tr><th>PROJET / CATÉGORIE</th><th>MONTANT</th><th>PÉRIODE DE RÉFÉRENCE</th><th>SOURCE / JUSTIFICATIF</th><th>VALIDATION</th><th>ACTIONS</th></tr></thead><tbody>
 {filtered.map(e=><tr key={e.id}><td><b>{projects.find(p=>p.code===e.project)?.name??e.project}</b><small>{e.id} · {e.category}</small></td><td className={styles.amount}>{money(e.amount,e.currency)}</td><td>{e.start} → {e.end}</td><td><b>{e.source}</b><small>{e.document||"Justificatif non renseigné"}{e.sourceDate?" · "+e.sourceDate:""}</small></td><td><span className={stateClass(e.validation)}>{e.validation}</span></td><td><div className={styles.actions}><button aria-label="Modifier" onClick={()=>open(e)}><Pencil size={14}/></button><button aria-label="Supprimer" onClick={()=>{if(confirm("Supprimer cette ligne de démonstration ?"))setEntries(v=>v.filter(x=>x.id!==e.id));}}><Trash2 size={14}/></button></div></td></tr>)}
 </tbody></table>{filtered.length===0&&<div className={styles.empty}>Aucun enregistrement correspondant.</div>}</div>
 </section>
 <section className={styles.panel}><div className={styles.panelHead}><div><h2>Précautions de calcul et de validation</h2><p>Les agrégats financiers seront activés après harmonisation des périodes, devises et définitions.</p></div><FileText size={20}/></div><ul className={styles.notes}><li>Ne pas comparer un budget annuel à une dépense mensuelle sans préciser la méthode et la période.</li><li>Ne pas assimiler une annonce de financement à un financement sécurisé.</li><li>Ne pas additionner engagements, décaissements et dépenses : ils décrivent des étapes différentes.</li><li>Les ratios ne seront calculés que si les valeurs sont connues, de même devise et méthodologiquement comparables.</li><li>Un justificatif et une source sont requis pour chaque enregistrement ; la validation effective relève d'un profil habilité.</li></ul></section>
 <footer>Prototype local · Données temporaires en mémoire navigateur · Aucun calcul financier consolidé, accès Supabase ou workflow institutionnel de validation n'est actif.</footer>
 </div>
 {modal&&<div className={styles.overlay}><div className={styles.modal}><div className={styles.modalHead}><div><h2>{editing?"Modifier l'enregistrement":"Ajouter un enregistrement financier"}</h2><p>La source et la période sont obligatoires. Le montant peut rester non renseigné.</p></div><button onClick={()=>setModal(false)}><X/></button></div>
 <div className={styles.formGrid}>
 <label className={styles.full}>Projet *<select value={form.project} onChange={e=>setForm({...form,project:e.target.value})}>{projects.map(p=><option key={p.code} value={p.code}>{p.code} · {p.name}</option>)}</select></label>
 <label>Catégorie financière *<select value={form.category} onChange={e=>setForm({...form,category:e.target.value as Category})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Montant (laisser vide si inconnu)<input type="number" min="0" step="0.01" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} placeholder="Non renseigné"/></label>
 <label>Devise<select value={form.currency} onChange={e=>setForm({...form,currency:e.target.value})}><option value="DJF">DJF – Franc djiboutien</option><option value="USD">USD – Dollar américain</option><option value="EUR">EUR – Euro</option></select></label><label>État de validation<select value={form.validation} onChange={e=>setForm({...form,validation:e.target.value as Validation})}><option>Brouillon</option><option>Soumis</option><option>Validé</option><option>Retourné</option></select></label>
 <label>Période du *<input type="date" value={form.start} onChange={e=>setForm({...form,start:e.target.value})}/></label><label>Au *<input type="date" value={form.end} onChange={e=>setForm({...form,end:e.target.value})}/></label>
 <label className={styles.full}>Source de l'information *<input value={form.source} onChange={e=>setForm({...form,source:e.target.value})} placeholder="Ex. document budgétaire, convention, état financier..."/></label>
 <label>Référence du justificatif<input value={form.document} onChange={e=>setForm({...form,document:e.target.value})}/></label><label>Date de la source<input type="date" value={form.sourceDate} onChange={e=>setForm({...form,sourceDate:e.target.value})}/></label>
 <label className={styles.full}>Commentaire<textarea value={form.comment} onChange={e=>setForm({...form,comment:e.target.value})}/></label>
 </div><div className={styles.modalFoot}><button className={styles.secondary} onClick={()=>setModal(false)}>Annuler</button><button className={styles.primary} onClick={save}>Enregistrer</button></div></div></div>}
 </main>;
}