"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import styles from "./planning.module.css";

type ActivityStatus = "À préparer" | "En cours" | "Bloquée" | "Achevée";
type Activity = {
  id: string; projectCode: string; projectName: string; title: string; responsible: string;
  start: string; end: string; progress: number | null; status: ActivityStatus; deliverable: string;
};
const demoActivities: Activity[] = [
  { id: "ACT-DEMO-001", projectCode: "AS-DEMO-001", projectName: "Réhabilitation d'un ouvrage hydraulique", title: "Diagnostic technique initial", responsible: "Service technique (exemple)", start: "2026-03-01", end: "2026-04-15", progress: 100, status: "Achevée", deliverable: "Rapport de diagnostic fictif" },
  { id: "ACT-DEMO-002", projectCode: "AS-DEMO-001", projectName: "Réhabilitation d'un ouvrage hydraulique", title: "Préparation du dossier de consultation", responsible: "Institution porteuse (exemple)", start: "2026-04-16", end: "2026-06-30", progress: 75, status: "En cours", deliverable: "Dossier de consultation" },
  { id: "ACT-DEMO-003", projectCode: "AS-DEMO-002", projectName: "Équipement d'une structure sanitaire", title: "Validation de la liste des équipements", responsible: "Service technique (exemple)", start: "2026-05-01", end: "2026-06-15", progress: 60, status: "En cours", deliverable: "Liste validée des équipements" },
  { id: "ACT-DEMO-004", projectCode: "AS-DEMO-004", projectName: "Aménagement d'une piste rurale", title: "Mobilisation des ressources", responsible: "Partenaire (exemple)", start: "2026-02-01", end: "2026-03-31", progress: null, status: "Bloquée", deliverable: "Plan de mobilisation" },
];
const blank = (): Omit<Activity, "id"> => ({ projectCode: "AS-DEMO-001", projectName: "Réhabilitation d'un ouvrage hydraulique", title: "", responsible: "", start: "", end: "", progress: null, status: "À préparer", deliverable: "" });
const dateLabel = (value: string) => value ? new Intl.DateTimeFormat("fr-FR").format(new Date(value + "T00:00:00")) : "Non renseignée";

export default function PlanningPage() {
  const [activities, setActivities] = useState(demoActivities);
  const [query, setQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("Tous les projets");
  const [statusFilter, setStatusFilter] = useState("Tous les statuts");
  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<Activity, "id">>(blank());
  const [error, setError] = useState("");

  const projectNames = Array.from(new Map(activities.map(a => [a.projectCode, a.projectName])).entries());
  const filtered = useMemo(() => activities.filter(a =>
    (projectFilter === "Tous les projets" || a.projectCode === projectFilter) &&
    (statusFilter === "Tous les statuts" || a.status === statusFilter) &&
    [a.title, a.projectName, a.responsible, a.projectCode].join(" ").toLowerCase().includes(query.toLowerCase())
  ), [activities, projectFilter, statusFilter, query]);

  const openCreate = () => { setSelectedId(null); setDraft(blank()); setError(""); setModal("create"); };
  const openEdit = (activity: Activity) => { const { id, ...values } = activity; setSelectedId(id); setDraft(values); setError(""); setModal("edit"); };
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.responsible.trim()) { setError("L'activité et le responsable sont obligatoires."); return; }
    if (draft.start && draft.end && draft.end < draft.start) { setError("La date de fin doit être postérieure ou égale à la date de début."); return; }
    if (modal === "edit" && selectedId) setActivities(current => current.map(a => a.id === selectedId ? { ...draft, id: selectedId } : a));
    else setActivities(current => [{ ...draft, id: "ACT-LOCAL-" + (current.length + 1).toString().padStart(3, "0") }, ...current]);
    setModal(null);
  };
  const remove = (activity: Activity) => {
    if (window.confirm("Supprimer cette activité de démonstration ?")) setActivities(current => current.filter(a => a.id !== activity.id));
  };
  const setField = <K extends keyof Omit<Activity, "id">>(key: K, value: Omit<Activity, "id">[K]) => setDraft(current => ({ ...current, [key]: value }));

  return <main className={styles.page}>
    <header className={styles.header}><Link href="/" className={styles.back}><ArrowLeft size={16}/> Tableau de bord</Link><span className={styles.demo}>PROTOTYPE · DONNÉES FICTIVES</span></header>
    <section className={styles.intro}><div><p className={styles.eyebrow}>TERRAVISION / ALI-SABIEH</p><h1>Planification opérationnelle</h1><p className={styles.subtitle}>Organiser les activités, les échéances, les responsabilités et les livrables associés aux projets.</p></div><button className={styles.primary} onClick={openCreate}><Plus size={17}/> Ajouter une activité</button></section>
    <div className={styles.notice}><strong>Prototype de démonstration.</strong> Les activités sont fictives et les modifications restent temporaires dans cette page. Aucun enregistrement en base de données n'est effectué.</div>
    <section className={styles.metrics}>
      <div><span>Activités affichées</span><b>{filtered.length}</b></div>
      <div><span>En cours</span><b>{activities.filter(a => a.status === "En cours").length}</b></div>
      <div><span>Bloquées</span><b>{activities.filter(a => a.status === "Bloquée").length}</b></div>
      <div><span>Échéances renseignées</span><b>{activities.filter(a => !!a.end).length} / {activities.length}</b></div>
    </section>
    <section className={styles.panel}>
      <div className={styles.toolbar}><div className={styles.search}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher une activité, un projet ou un responsable"/></div>
        <select value={projectFilter} onChange={e=>setProjectFilter(e.target.value)}><option value="Tous les projets">Tous les projets</option>{projectNames.map(([code,name])=><option key={code} value={code}>{code} · {name}</option>)}</select>
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>Tous les statuts</option><option>À préparer</option><option>En cours</option><option>Bloquée</option><option>Achevée</option></select>
      </div>
      <div className={styles.tableWrap}><table><thead><tr><th>ACTIVITÉ / PROJET</th><th>RESPONSABLE</th><th>DÉBUT PRÉVU</th><th>FIN PRÉVUE</th><th>AVANCEMENT</th><th>STATUT</th><th>LIVRABLE</th><th>ACTIONS</th></tr></thead><tbody>
        {filtered.map(a=><tr key={a.id}><td><b>{a.title}</b><small>{a.projectCode} · {a.projectName}</small></td><td>{a.responsible}</td><td>{dateLabel(a.start)}</td><td>{dateLabel(a.end)}</td><td>{a.progress === null ? "Non renseigné" : <><div className={styles.progress}><i style={{width: a.progress + "%"}}/></div><small>{a.progress}%</small></>}</td><td><span className={styles["status"+a.status.replaceAll(" ","")]}>{a.status}</span></td><td>{a.deliverable || "Non renseigné"}</td><td><div className={styles.actions}><button title="Modifier" onClick={()=>openEdit(a)}><Pencil size={15}/></button><button title="Supprimer" onClick={()=>remove(a)}><Trash2 size={15}/></button></div></td></tr>)}
      </tbody></table>{filtered.length===0 && <div className={styles.empty}>Aucune activité ne correspond aux critères.</div>}</div>
    </section>
    <section className={styles.note}><CalendarDays size={18}/><div><b>Évolution prévue : diagramme de Gantt et dépendances</b><p>La vue chronologique complète, les jalons, les liens entre tâches et l'affectation des ressources seront ajoutés dans une prochaine étape après validation du modèle de planification.</p></div></section>
    <p className={styles.footnote}>Une progression inconnue reste « Non renseignée ». Les pourcentages doivent être appuyés par des éléments de suivi vérifiables et validés.</p>
    {modal && <div className={styles.overlay} onMouseDown={e=>{if(e.target===e.currentTarget)setModal(null);}}><section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className={styles.dialogHead}><div><p className={styles.eyebrow}>PLANIFICATION DU PROJET</p><h2 id="dialog-title">{modal==="edit"?"Modifier l'activité":"Nouvelle activité"}</h2></div><button className={styles.close} onClick={()=>setModal(null)} aria-label="Fermer"><X size={19}/></button></div>
      <form onSubmit={save}><div className={styles.formGrid}>
        <label className={styles.field}><span>Projet associé *</span><select value={draft.projectCode} onChange={e=>{const p=projectNames.find(([code])=>code===e.target.value);setDraft(current=>({...current,projectCode:e.target.value,projectName:p?.[1]??"Projet à préciser"}));}}>{projectNames.map(([code,name])=><option key={code} value={code}>{code} · {name}</option>)}</select></label>
        <label className={styles.field}><span>Intitulé de l'activité *</span><input value={draft.title} onChange={e=>setField("title",e.target.value)} required/></label>
        <label className={styles.field}><span>Responsable *</span><input value={draft.responsible} onChange={e=>setField("responsible",e.target.value)} placeholder="Institution ou responsable désigné" required/></label>
        <label className={styles.field}><span>Statut</span><select value={draft.status} onChange={e=>setField("status",e.target.value as ActivityStatus)}><option>À préparer</option><option>En cours</option><option>Bloquée</option><option>Achevée</option></select></label>
        <label className={styles.field}><span>Date de début prévue</span><input type="date" value={draft.start} onChange={e=>setField("start",e.target.value)}/></label>
        <label className={styles.field}><span>Date de fin prévue</span><input type="date" value={draft.end} onChange={e=>setField("end",e.target.value)}/></label>
        <label className={styles.field}><span>Avancement (%)</span><input type="number" min="0" max="100" value={draft.progress??""} onChange={e=>setField("progress",e.target.value===""?null:Number(e.target.value))} placeholder="Laisser vide si inconnu"/></label>
        <label className={styles.field}><span>Livrable attendu</span><input value={draft.deliverable} onChange={e=>setField("deliverable",e.target.value)}/></label>
      </div>{error&&<p className={styles.error}>{error}</p>}<div className={styles.dialogActions}><button type="button" className={styles.secondary} onClick={()=>setModal(null)}>Annuler</button><button type="submit" className={styles.primary}>{modal==="edit"?"Enregistrer":"Créer l'activité"}</button></div></form>
    </section></div>}
  </main>;
}
