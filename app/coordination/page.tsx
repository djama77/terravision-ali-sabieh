"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, CircleAlert, ClipboardList, Plus, Search, Users, X, Pencil, Trash2 } from "lucide-react";
import styles from "./coordination.module.css";
type ActionStatus = "À traiter" | "En cours" | "Réalisée" | "Reportée";
type CoordinationAction = { id:string; title:string; owner:string; deadline:string; status:ActionStatus; meetingId:string; demo:boolean };
type Meeting = { id:string; title:string; date:string; place:string; organizer:string; project:string; participants:string; agenda:string; minutes:string; demo:boolean };
const initialMeetings:Meeting[] = [
{id:"DEMO-REU-001",title:"Réunion de coordination sectorielle",date:"2026-11-18",place:"Ali-Sabieh-ville",organizer:"Administration régionale (exemple)",project:"Portefeuille régional – exemple",participants:"Services techniques, collectivités et partenaires (liste fictive)",agenda:"Point sur les interventions et besoins de coordination",minutes:"Compte rendu fictif destiné à illustrer la saisie et le suivi des décisions.",demo:true},
{id:"DEMO-REU-002",title:"Concertation sur les données territoriales",date:"2026-11-25",place:"Holl-Holl",organizer:"Équipe de démonstration",project:"Sans rattachement",participants:"Représentants sectoriels (participants fictifs)",agenda:"Sources de données, périodicité et modalités de partage",minutes:"Exemple de compte rendu. Aucune réunion réelle n'est rapportée.",demo:true}
];
const initialActions:CoordinationAction[] = [
{id:"DEMO-ACT-001",title:"Transmettre la liste des sources de données disponibles",owner:"Service sectoriel (exemple)",deadline:"2026-12-15",status:"En cours",meetingId:"DEMO-REU-002",demo:true},
{id:"DEMO-ACT-002",title:"Consolider les observations de la réunion",owner:"Coordination régionale (exemple)",deadline:"2026-12-10",status:"À traiter",meetingId:"DEMO-REU-001",demo:true},
{id:"DEMO-ACT-003",title:"Partager le relevé des décisions",owner:"Secrétariat de séance (exemple)",deadline:"2026-11-30",status:"Réalisée",meetingId:"DEMO-REU-001",demo:true}
];
const institutions=["Administration régionale (exemple)","Service de l'éducation (exemple)","Service de la santé (exemple)","Service de l'hydraulique (exemple)","Service de l'équipement (exemple)","Partenaire technique (exemple)"];
const blankMeeting={title:"",date:"",place:"Ali-Sabieh-ville",organizer:"",project:"",participants:"",agenda:"",minutes:""};
const blankAction={title:"",owner:"",deadline:"",status:"À traiter" as ActionStatus,meetingId:""};
export default function CoordinationPage(){
const [meetings,setMeetings]=useState(initialMeetings),[actions,setActions]=useState(initialActions);
const [query,setQuery]=useState(""),[showMeeting,setShowMeeting]=useState(false),[showAction,setShowAction]=useState(false);
const [editingMeeting,setEditingMeeting]=useState<string|null>(null),[editingAction,setEditingAction]=useState<string|null>(null);
const [meetingForm,setMeetingForm]=useState(blankMeeting),[actionForm,setActionForm]=useState(blankAction);
const filtered=useMemo(()=>meetings.filter(m=>(m.title+m.place+m.organizer+m.project).toLowerCase().includes(query.toLowerCase())),[meetings,query]);
const pending=actions.filter(a=>a.status==="À traiter"||a.status==="En cours").length;
const openMeeting=(m?:Meeting)=>{setEditingMeeting(m?.id??null);setMeetingForm(m?{title:m.title,date:m.date,place:m.place,organizer:m.organizer,project:m.project,participants:m.participants,agenda:m.agenda,minutes:m.minutes}:blankMeeting);setShowMeeting(true)};
const saveMeeting=()=>{if(!meetingForm.title.trim()||!meetingForm.date||!meetingForm.organizer.trim())return;if(editingMeeting)setMeetings(v=>v.map(m=>m.id===editingMeeting?{...m,...meetingForm}:m));else setMeetings(v=>[{...meetingForm,id:"DEMO-REU-"+Date.now(),demo:true},...v]);setShowMeeting(false)};
const openAction=(a?:CoordinationAction)=>{setEditingAction(a?.id??null);setActionForm(a?{title:a.title,owner:a.owner,deadline:a.deadline,status:a.status,meetingId:a.meetingId}:{...blankAction,meetingId:meetings[0]?.id??""});setShowAction(true)};
const saveAction=()=>{if(!actionForm.title.trim()||!actionForm.owner.trim()||!actionForm.deadline||!actionForm.meetingId)return;if(editingAction)setActions(v=>v.map(a=>a.id===editingAction?{...a,...actionForm}:a));else setActions(v=>[{...actionForm,id:"DEMO-ACT-"+Date.now(),demo:true},...v]);setShowAction(false)};
const statusClass=(s:ActionStatus)=>s==="Réalisée"?styles.done:s==="En cours"?styles.progress:s==="Reportée"?styles.postponed:styles.pending;
return <main className={styles.page}>
<header className={styles.top}><Link href="/" className={styles.back}><ArrowLeft size={16}/> Tableau de bord</Link><span className={styles.demo}>MODE DÉMONSTRATION</span></header>
<div className={styles.content}>
<div className={styles.heading}><div><div className={styles.eyebrow}>TERRAVISION · ALI-SABIEH</div><h1>Coordination institutionnelle</h1><p>Organiser les échanges entre acteurs et suivre les décisions issues des réunions.</p></div><button className={styles.primary} onClick={()=>openMeeting()}><Plus size={16}/> Nouvelle réunion</button></div>
<div className={styles.warning}><CircleAlert size={18}/><span><b>Jeu de démonstration fictif.</b> Les institutions, réunions, participants et actions affichés ne décrivent pas des activités réelles. Ne saisissez aucune donnée administrative réelle dans ce prototype.</span></div>
<div className={styles.metrics}>
<div><span><CalendarDays size={17}/> Réunions enregistrées</span><strong>{meetings.length.toString().padStart(2,"0")}</strong><small>Exemples de démonstration</small></div>
<div><span><ClipboardList size={17}/> Décisions et actions</span><strong>{actions.length.toString().padStart(2,"0")}</strong><small>Rattachées à une réunion</small></div>
<div><span><CircleAlert size={17}/> Actions à suivre</span><strong>{pending.toString().padStart(2,"0")}</strong><small>À traiter ou en cours</small></div>
<div><span><Users size={17}/> Institutions référencées</span><strong>{institutions.length.toString().padStart(2,"0")}</strong><small>Liste indicative fictive</small></div>
</div>
<section className={styles.panel}><div className={styles.panelHead}><div><h2>Répertoire institutionnel indicatif</h2><p>Référentiel à confirmer avec les acteurs compétents.</p></div></div><div className={styles.institutions}>{institutions.map((x,i)=><span key={i}><Users size={14}/>{x}</span>)}</div></section>
<section className={styles.panel}>
<div className={styles.panelHead}><div><h2>Réunions et comptes rendus</h2><p>Consulter les réunions et les décisions qui en découlent.</p></div><button className={styles.secondary} onClick={()=>openAction()}><Plus size={15}/> Ajouter une action</button></div>
<div className={styles.filters}><div className={styles.search}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher une réunion, un lieu, un acteur..."/></div></div>
<div className={styles.meetings}>{filtered.map(m=><article className={styles.meeting} key={m.id}>
<div className={styles.meetingTop}><div><span className={styles.code}>{m.id}</span><h3>{m.title}</h3><p>{m.date} · {m.place} · Organisateur : {m.organizer}</p></div><div className={styles.meetingButtons}><button aria-label="Modifier la réunion" onClick={()=>openMeeting(m)}><Pencil size={15}/></button><button aria-label="Supprimer la réunion" onClick={()=>{if(confirm("Supprimer cette réunion de démonstration et ses actions associées ?")){setMeetings(v=>v.filter(x=>x.id!==m.id));setActions(v=>v.filter(a=>a.meetingId!==m.id));}}}><Trash2 size={15}/></button></div></div>
<div className={styles.details}><div><b>Projet / programme</b><span>{m.project||"Non renseigné"}</span></div><div><b>Participants</b><span>{m.participants||"Non renseigné"}</span></div><div><b>Ordre du jour</b><span>{m.agenda||"Non renseigné"}</span></div><div><b>Compte rendu</b><span>{m.minutes||"Non renseigné"}</span></div></div>
<div className={styles.actionList}><b>Décisions et actions associées</b>{actions.filter(a=>a.meetingId===m.id).length===0?<small>Aucune action enregistrée.</small>:actions.filter(a=>a.meetingId===m.id).map(a=><div className={styles.actionRow} key={a.id}><div><strong>{a.title}</strong><small>Responsable : {a.owner} · Échéance : {a.deadline}</small></div><select aria-label={"Statut de "+a.title} value={a.status} onChange={e=>setActions(v=>v.map(x=>x.id===a.id?{...x,status:e.target.value as ActionStatus}:x))}><option>À traiter</option><option>En cours</option><option>Réalisée</option><option>Reportée</option></select><span className={statusClass(a.status)}>{a.status}</span><button aria-label="Modifier l'action" onClick={()=>openAction(a)}><Pencil size={14}/></button><button aria-label="Supprimer l'action" onClick={()=>setActions(v=>v.filter(x=>x.id!==a.id))}><Trash2 size={14}/></button></div>)}</div>
</article>)}{filtered.length===0&&<div className={styles.empty}>Aucune réunion ne correspond à la recherche.</div>}</div>
</section>
<footer>Prototype fonctionnel local · Les modifications disparaissent au rechargement. Aucune connexion Supabase, authentification ou validation institutionnelle n'est active.</footer>
</div>
{showMeeting&&<div className={styles.overlay}><div className={styles.modal}><div className={styles.modalHead}><div><h2>{editingMeeting?"Modifier la réunion":"Enregistrer une réunion"}</h2><p>Les champs obligatoires sont signalés par *.</p></div><button onClick={()=>setShowMeeting(false)}><X/></button></div><div className={styles.formGrid}>
<label className={styles.full}>Intitulé *<input value={meetingForm.title} onChange={e=>setMeetingForm({...meetingForm,title:e.target.value})}/></label>
<label>Date *<input type="date" value={meetingForm.date} onChange={e=>setMeetingForm({...meetingForm,date:e.target.value})}/></label><label>Lieu<input value={meetingForm.place} onChange={e=>setMeetingForm({...meetingForm,place:e.target.value})}/></label>
<label>Organisateur *<input value={meetingForm.organizer} onChange={e=>setMeetingForm({...meetingForm,organizer:e.target.value})}/></label><label>Projet / programme<input value={meetingForm.project} onChange={e=>setMeetingForm({...meetingForm,project:e.target.value})}/></label>
<label className={styles.full}>Participants<textarea value={meetingForm.participants} onChange={e=>setMeetingForm({...meetingForm,participants:e.target.value})}/></label><label className={styles.full}>Ordre du jour<textarea value={meetingForm.agenda} onChange={e=>setMeetingForm({...meetingForm,agenda:e.target.value})}/></label><label className={styles.full}>Compte rendu / synthèse<textarea value={meetingForm.minutes} onChange={e=>setMeetingForm({...meetingForm,minutes:e.target.value})}/></label>
</div><div className={styles.modalFoot}><button className={styles.secondary} onClick={()=>setShowMeeting(false)}>Annuler</button><button className={styles.primary} onClick={saveMeeting}>Enregistrer</button></div></div></div>}
{showAction&&<div className={styles.overlay}><div className={styles.modal}><div className={styles.modalHead}><div><h2>{editingAction?"Modifier l'action":"Ajouter une décision ou action"}</h2><p>Chaque action doit avoir un responsable et une échéance.</p></div><button onClick={()=>setShowAction(false)}><X/></button></div><div className={styles.formGrid}>
<label className={styles.full}>Décision / action *<input value={actionForm.title} onChange={e=>setActionForm({...actionForm,title:e.target.value})}/></label><label>Responsable *<input value={actionForm.owner} onChange={e=>setActionForm({...actionForm,owner:e.target.value})}/></label><label>Échéance *<input type="date" value={actionForm.deadline} onChange={e=>setActionForm({...actionForm,deadline:e.target.value})}/></label><label>Réunion de référence *<select value={actionForm.meetingId} onChange={e=>setActionForm({...actionForm,meetingId:e.target.value})}>{meetings.map(m=><option key={m.id} value={m.id}>{m.title}</option>)}</select></label><label>Statut<select value={actionForm.status} onChange={e=>setActionForm({...actionForm,status:e.target.value as ActionStatus})}><option>À traiter</option><option>En cours</option><option>Réalisée</option><option>Reportée</option></select></label>
</div><div className={styles.modalFoot}><button className={styles.secondary} onClick={()=>setShowAction(false)}>Annuler</button><button className={styles.primary} onClick={saveAction}>Enregistrer</button></div></div></div>}
</main>;
}