"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Eye, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import styles from "./projects.module.css";

type ProjectStatus = "À préparer" | "En cours" | "À risque" | "En retard" | "Achevé";
type Project = {
  id: string;
  code: string;
  title: string;
  sector: string;
  locality: string;
  institution: string;
  pndAxis: string;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  budget: number | null;
  funding: string;
  validation: "Brouillon" | "Soumis" | "Validé";
  description: string;
};

const initialProjects: Project[] = [
  { id: "1", code: "AS-DEMO-001", title: "Réhabilitation d'un ouvrage hydraulique", sector: "Eau", locality: "Assamo", institution: "Service technique (exemple)", pndAxis: "Capital humain", status: "En cours", startDate: "2026-03-01", endDate: "2027-02-28", budget: 85000000, funding: "À confirmer", validation: "Brouillon", description: "Fiche fictive utilisée pour illustrer le registre régional." },
  { id: "2", code: "AS-DEMO-002", title: "Équipement d'une structure sanitaire", sector: "Santé", locality: "Ali-Sabieh-ville", institution: "Service technique (exemple)", pndAxis: "Capital humain", status: "À risque", startDate: "2026-05-01", endDate: "2026-12-31", budget: 42000000, funding: "À confirmer", validation: "Soumis", description: "Fiche fictive utilisée pour illustrer le registre régional." },
  { id: "3", code: "AS-DEMO-003", title: "Amélioration des infrastructures scolaires", sector: "Éducation", locality: "Holl-Holl", institution: "Service technique (exemple)", pndAxis: "Capital humain", status: "À préparer", startDate: "2027-01-01", endDate: "2027-12-31", budget: null, funding: "Non renseigné", validation: "Brouillon", description: "Fiche fictive ; budget non renseigné." },
  { id: "4", code: "AS-DEMO-004", title: "Aménagement d'une piste rurale", sector: "Infrastructures", locality: "Ali-Addé", institution: "Service technique (exemple)", pndAxis: "Diversification économique et transformation structurelle", status: "En retard", startDate: "2025-11-01", endDate: "2026-10-31", budget: 120000000, funding: "À confirmer", validation: "Validé", description: "Fiche fictive utilisée pour illustrer les statuts de validation." },
];

const axes = [
  "Diversification économique et transformation structurelle",
  "Capital humain",
  "Gouvernance",
  "Transition écologique et résilience climatique",
];
const sectors = ["Agriculture", "Eau", "Éducation", "Énergie", "Environnement", "Élevage", "Emploi", "Infrastructures", "Santé", "Autre"];
const localities = ["Ali-Sabieh-ville", "Holl-Holl", "Ali-Addé", "Assamo", "Zone rurale / autre"];
const statuses: ProjectStatus[] = ["À préparer", "En cours", "À risque", "En retard", "Achevé"];

const blankProject = (): Omit<Project, "id"> => ({
  code: "", title: "", sector: "Eau", locality: "Ali-Sabieh-ville", institution: "",
  pndAxis: axes[1], status: "À préparer", startDate: "", endDate: "", budget: null,
  funding: "", validation: "Brouillon", description: "",
});
const money = (value: number | null) => value === null ? "Non renseigné" : new Intl.NumberFormat("fr-FR").format(value) + " FDJ";

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous les statuts");
  const [sectorFilter, setSectorFilter] = useState("Tous les secteurs");
  const [modal, setModal] = useState<"create" | "edit" | "view" | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<Project, "id">>(blankProject());
  const [error, setError] = useState("");

  const selected = projects.find((project) => project.id === selectedId) ?? null;
  const filtered = useMemo(() => projects.filter((project) => {
    const haystack = [project.code, project.title, project.locality, project.institution].join(" ").toLowerCase();
    return haystack.includes(query.toLowerCase())
      && (statusFilter === "Tous les statuts" || project.status === statusFilter)
      && (sectorFilter === "Tous les secteurs" || project.sector === sectorFilter);
  }), [projects, query, statusFilter, sectorFilter]);

  const openCreate = () => {
    setSelectedId(null);
    setDraft(blankProject());
    setError("");
    setModal("create");
  };
  const openEdit = (project: Project) => {
    const { id, ...values } = project;
    setSelectedId(id);
    setDraft(values);
    setError("");
    setModal("edit");
  };
  const saveProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.code.trim() || !draft.title.trim() || !draft.institution.trim()) {
      setError("Le code, l'intitulé et l'institution porteuse sont obligatoires.");
      return;
    }
    if (draft.startDate && draft.endDate && draft.endDate < draft.startDate) {
      setError("La date de fin ne peut pas être antérieure à la date de début.");
      return;
    }
    if (modal === "edit" && selectedId) {
      setProjects((current) => current.map((item) => item.id === selectedId ? { ...draft, id: selectedId } : item));
    } else {
      setProjects((current) => [{ ...draft, id: crypto.randomUUID() }, ...current]);
    }
    setModal(null);
    setError("");
  };
  const removeProject = (project: Project) => {
    if (window.confirm("Supprimer cette fiche de démonstration ?")) {
      setProjects((current) => current.filter((item) => item.id !== project.id));
      if (selectedId === project.id) setModal(null);
    }
  };
  const exportCsv = () => {
    const columns = ["Code", "Intitulé", "Secteur", "Localité", "Institution", "Axe PND", "Statut", "Début", "Fin", "Budget FDJ", "Validation"];
    const rows = filtered.map((p) => [p.code, p.title, p.sector, p.locality, p.institution, p.pndAxis, p.status, p.startDate, p.endDate, p.budget ?? "", p.validation]);
    const csv = [columns, ...rows].map((row) => row.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(";")).join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "terravision-registre-projets-demo.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return <main className={styles.page}>
    <header className={styles.header}>
      <Link href="/" className={styles.back}><ArrowLeft size={16}/> Tableau de bord</Link>
      <span className={styles.demo}>PROTOTYPE · DONNÉES FICTIVES</span>
    </header>
    <section className={styles.intro}>
      <div><p className={styles.eyebrow}>TERRAVISION / ALI-SABIEH</p><h1>Registre régional des projets</h1><p className={styles.subtitle}>Un portefeuille structuré pour préparer, suivre et documenter les projets de développement public.</p></div>
      <button className={styles.primary} onClick={openCreate}><Plus size={17}/> Ajouter un projet</button>
    </section>
    <div className={styles.warning}><strong>Attention :</strong> les fiches initiales sont entièrement fictives. Les créations, modifications et suppressions sont conservées uniquement dans l'état temporaire de cette page ; aucune donnée n'est envoyée à une base de données.</div>
    <section className={styles.stats}>
      <div><span>Projets affichés</span><strong>{filtered.length.toString().padStart(2, "0")}</strong></div>
      <div><span>En cours</span><strong>{projects.filter(p => p.status === "En cours").length.toString().padStart(2, "0")}</strong></div>
      <div><span>À risque / en retard</span><strong>{projects.filter(p => p.status === "À risque" || p.status === "En retard").length.toString().padStart(2, "0")}</strong></div>
      <div><span>Budget connu</span><strong>{money(projects.reduce((sum, p) => sum + (p.budget ?? 0), 0))}</strong><small>Les budgets inconnus sont exclus du total.</small></div>
    </section>
    <section className={styles.panel}>
      <div className={styles.toolbar}>
        <div className={styles.search}><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher par code, projet, localité, institution"/></div>
        <select value={sectorFilter} onChange={e => setSectorFilter(e.target.value)}><option>Tous les secteurs</option>{sectors.map(s => <option key={s}>{s}</option>)}</select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>Tous les statuts</option>{statuses.map(s => <option key={s}>{s}</option>)}</select>
        <button className={styles.secondary} onClick={exportCsv}><Download size={15}/> Export CSV</button>
      </div>
      <div className={styles.tableWrap}><table><thead><tr><th>CODE / PROJET</th><th>SECTEUR</th><th>LOCALITÉ</th><th>INSTITUTION PORTEUSE</th><th>CALENDRIER</th><th>BUDGET</th><th>STATUT</th><th>VALIDATION</th><th>ACTIONS</th></tr></thead>
        <tbody>{filtered.map(project => <tr key={project.id}>
          <td><b>{project.title}</b><small>{project.code}</small></td><td>{project.sector}</td><td>{project.locality}</td><td>{project.institution}</td>
          <td>{project.startDate || "Non renseigné"}<small>au {project.endDate || "Non renseigné"}</small></td><td>{money(project.budget)}</td>
          <td><span className={styles["status" + project.status.replaceAll(" ", "").replace("/", "")]}>{project.status}</span></td>
          <td><span className={styles.validation}>{project.validation}</span></td>
          <td><div className={styles.actions}><button title="Consulter" onClick={() => {setSelectedId(project.id);setModal("view");}}><Eye size={15}/></button><button title="Modifier" onClick={() => openEdit(project)}><Pencil size={15}/></button><button title="Supprimer" onClick={() => removeProject(project)}><Trash2 size={15}/></button></div></td>
        </tr>)}</tbody></table>
        {filtered.length === 0 && <div className={styles.empty}>Aucun projet ne correspond aux filtres sélectionnés.</div>}
      </div>
    </section>
    <p className={styles.footnote}>Règle de gestion : une donnée absente reste « Non renseignée » et n'est jamais assimilée à zéro. Le statut de validation est distinct du statut d'exécution.</p>

    {modal && <div className={styles.overlay} onMouseDown={e => {if (e.target === e.currentTarget) setModal(null);}}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className={styles.dialogHead}><div><p className={styles.eyebrow}>FICHE PROJET</p><h2 id="dialog-title">{modal === "create" ? "Nouveau projet" : modal === "edit" ? "Modifier le projet" : "Détail du projet"}</h2></div><button className={styles.close} onClick={() => setModal(null)} aria-label="Fermer"><X size={19}/></button></div>
        {modal === "view" && selected ? <div className={styles.detailGrid}>
          <Detail label="Code projet" value={selected.code}/><Detail label="Intitulé" value={selected.title}/><Detail label="Secteur" value={selected.sector}/><Detail label="Localité" value={selected.locality}/><Detail label="Institution porteuse" value={selected.institution}/><Detail label="Axe PND" value={selected.pndAxis}/><Detail label="Statut d'exécution" value={selected.status}/><Detail label="Statut de validation" value={selected.validation}/><Detail label="Date de début" value={selected.startDate || "Non renseigné"}/><Detail label="Date de fin" value={selected.endDate || "Non renseigné"}/><Detail label="Budget" value={money(selected.budget)}/><Detail label="Financement" value={selected.funding || "Non renseigné"}/><div className={styles.full}><Detail label="Description" value={selected.description || "Non renseigné"}/></div>
          <div className={styles.dialogActions}><button className={styles.secondary} onClick={() => openEdit(selected)}><Pencil size={15}/> Modifier</button><button className={styles.primary} onClick={() => setModal(null)}>Fermer</button></div>
        </div> : <form onSubmit={saveProject}>
          <div className={styles.formGrid}>
            <Field label="Code projet *"><input value={draft.code} onChange={e=>setDraft({...draft,code:e.target.value})} placeholder="Ex. AS-2027-001" required/></Field>
            <Field label="Intitulé du projet *"><input value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})} required/></Field>
            <Field label="Secteur"><select value={draft.sector} onChange={e=>setDraft({...draft,sector:e.target.value})}>{sectors.map(s=><option key={s}>{s}</option>)}</select></Field>
            <Field label="Localité"><select value={draft.locality} onChange={e=>setDraft({...draft,locality:e.target.value})}>{localities.map(s=><option key={s}>{s}</option>)}</select></Field>
            <Field label="Institution porteuse *"><input value={draft.institution} onChange={e=>setDraft({...draft,institution:e.target.value})} required/></Field>
            <Field label="Axe du PND ADEEG"><select value={draft.pndAxis} onChange={e=>setDraft({...draft,pndAxis:e.target.value})}>{axes.map(s=><option key={s}>{s}</option>)}</select></Field>
            <Field label="Statut d'exécution"><select value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value as ProjectStatus})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></Field>
            <Field label="Validation des données"><select value={draft.validation} onChange={e=>setDraft({...draft,validation:e.target.value as Project["validation"]})}><option>Brouillon</option><option>Soumis</option><option>Validé</option></select></Field>
            <Field label="Date de début prévue"><input type="date" value={draft.startDate} onChange={e=>setDraft({...draft,startDate:e.target.value})}/></Field>
            <Field label="Date de fin prévue"><input type="date" value={draft.endDate} onChange={e=>setDraft({...draft,endDate:e.target.value})}/></Field>
            <Field label="Budget prévisionnel (FDJ)"><input type="number" min="0" value={draft.budget ?? ""} onChange={e=>setDraft({...draft,budget:e.target.value === "" ? null : Number(e.target.value)})} placeholder="Laisser vide si inconnu"/></Field>
            <Field label="Source de financement"><input value={draft.funding} onChange={e=>setDraft({...draft,funding:e.target.value})} placeholder="Non renseigné si inconnu"/></Field>
            <div className={styles.full}><Field label="Description / justification"><textarea rows={3} value={draft.description} onChange={e=>setDraft({...draft,description:e.target.value})}/></Field></div>
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.dialogActions}><button type="button" className={styles.secondary} onClick={() => setModal(null)}>Annuler</button><button type="submit" className={styles.primary}>{modal === "edit" ? "Enregistrer les modifications" : "Créer la fiche"}</button></div>
        </form>}
      </section>
    </div>}
  </main>;
}

function Field({label,children}:{label:string;children:React.ReactNode}) { return <label className={styles.field}><span>{label}</span>{children}</label>; }
function Detail({label,value}:{label:string;value:string}) { return <div className={styles.detail}><span>{label}</span><b>{value}</b></div>; }
