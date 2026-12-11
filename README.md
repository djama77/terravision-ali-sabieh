# TERRAVISION – Ali-Sabieh

**La donnée au service du pilotage du développement régional.**

Plateforme numérique prototype de gouvernance, de planification, de coordination et de suivi-évaluation des projets et programmes de développement public dans la région d'Ali-Sabieh, République de Djibouti.

## Référence académique

Le projet illustre le mémoire de Licence professionnelle en Gestion de Projet :

> « Conception d’un dispositif intégré de gouvernance, de planification et de suivi-évaluation des projets et programmes de développement public : cas de la région d’Ali-Sabieh ».

TERRAVISION est un prototype d'appui à la conception. Il ne constitue pas un système officiellement adopté, ne crée pas une nouvelle structure administrative et ne remplace pas les systèmes ni les responsabilités des institutions.

## Finalité

Structurer les informations du portefeuille régional, faciliter la planification et la coordination, documenter l'avancement physique et financier, suivre les résultats et produire des éléments d'aide à la décision.

## Périmètre territorial et stratégique

- Région d'Ali-Sabieh : Ali-Sabieh-ville, Holl-Holl, Ali-Addé, Assamo et localités rurales pertinentes.
- Alignement prévu sur le PND ADEEG 2025–2030, sous réserve d'intégration des référentiels officiels validés.
- Secteurs indicatifs : éducation, santé, eau, agriculture, élevage, énergie, infrastructures, emploi, environnement et développement économique et social.

## Modules fonctionnels cibles

1. Registre régional des projets et programmes.
2. Planification opérationnelle : objectifs, résultats, activités, tâches, jalons et responsabilités.
3. Coordination institutionnelle : acteurs, réunions, décisions et actions.
4. Suivi financier : budget initial/révisé, financement, engagements, décaissements et dépenses.
5. Suivi physique : réalisations, preuves, périodes et progression.
6. Gestion des risques, contraintes et mesures correctives.
7. Suivi-évaluation : indicateurs, références, cibles, observations et sources.
8. Cartographie interactive des interventions.
9. Tableaux de bord et rapports périodiques.
10. Assistant intelligent, uniquement dans une phase ultérieure et avec validation humaine.

## Principes non négociables

- Une donnée absente n'est jamais assimilée à zéro.
- Toute valeur de suivi doit être datée, sourcée et rattachée à une période.
- Les états brouillon, soumis, validé, retourné et archivé sont distincts.
- Les données provisoires ne sont pas présentées comme validées.
- Les rôles de saisie, validation et consultation sont séparés.
- Les données de démonstration sont fictives et explicitement signalées.
- Les institutions restent responsables des données qu'elles produisent.
- Aucun chiffre, projet, résultat ou indicateur réel ne doit être inventé.

## Documentation du projet

| Document | Contenu |
|---|---|
| [Cahier des charges](docs/CAHIER-DES-CHARGES.md) | Besoins fonctionnels et exigences |
| [Alignement avec le mémoire](docs/ALIGNEMENT-MEMOIRE.md) | Problématique, objectifs, méthode et correspondance mémoire/plateforme |
| [Gouvernance des données](docs/GOUVERNANCE-DES-DONNEES.md) | Acteurs, validation, qualité et sécurité |
| [Modèle de données](docs/MODELE-DE-DONNEES.md) | Entités, relations et règles de structuration |
| [Plan de management du projet](docs/PLAN-DE-MANAGEMENT-DU-PROJET.md) | WBS, calendrier, responsabilités, risques et critères de réussite |
| [Dictionnaire des indicateurs](docs/DICTIONNAIRE-DES-INDICATEURS.md) | Définitions et règles de calcul des indicateurs |
| [Plan de tests](docs/PLAN-DE-TESTS.md) | Scénarios fonctionnels, qualité et sécurité |
| [Étude comparative GitHub](docs/ETUDE-COMPARATIVE-PROJETS-GITHUB.md) | Inspirations OpenProject, Hikaya Activity, Indicator Library et Plane |
| [Feuille de route](docs/ROADMAP.md) | Phases de réalisation et priorités |
| [Migration PostgreSQL initiale](supabase/migrations/001_initial_schema.sql) | Schéma de départ à examiner avant toute exécution |

## Préparation de l'environnement Neon

- [Guide Neon – environnement de test gratuit](docs/NEON-ENVIRONNEMENT-TEST.md) : création manuelle, garde-fous de coûts, configuration des secrets et étapes de validation. Aucun projet Neon n'est créé automatiquement.
- [Migration PostgreSQL dédiée à Neon](neon/migrations/001_initial_schema.sql) : adaptation de test du schéma, non exécutée et à relire avant usage.

## Architecture technique cible

- Interface : Next.js, React, TypeScript.
- Base de données cible de test : Neon PostgreSQL (plan Free, environnement isolé, non créé automatiquement). La référence SQL historique Supabase reste inchangée ; une migration Neon dédiée et une authentification doivent être préparées avant toute connexion applicative.
- Cartographie : Leaflet / OpenStreetMap.
- Visualisation : Recharts.
- Versionnement : GitHub.
- Hébergement cible : Vercel, après tests et configuration.

## Modules disponibles

Le registre régional est accessible à `/projects`, la planification à `/planning`, la coordination institutionnelle à `/coordination` le suivi financier à `/finance` et le suivi physique à `/suivi-physique`. Ces interfaces proposent des démonstrations de saisie et de suivi, mais leurs opérations restent temporaires dans le navigateur et ne sont pas connectées à une base de données.

## Module cartographie – prototype réalisé

L'interface `/cartographie` propose un registre de sites rattachés à un projet, une localité, un secteur, un statut, des coordonnées facultatives, une source et une précision de localisation. Les coordonnées sont contrôlées dans leurs plages numériques et ne sont jamais préremplies artificiellement. Les exemples sont fictifs et non géolocalisés. Le fond cartographique de contexte est intégré, mais les marqueurs sur la carte nécessitent encore l'intégration d'un moteur cartographique dédié. Les fiches restent temporaires dans le navigateur.

## État actuel

Le dépôt contient une première interface de démonstration et les documents de conception. Les données affichées dans l'interface sont fictives. La migration SQL est une base de conception : elle n'a pas été appliquée à une base Supabase. L'authentification réelle, les politiques RLS détaillées, les opérations CRUD connectées, les exports et la cartographie interactive restent à développer et tester.

## Feuille de route indicative

| Phase | Activité | Durée indicative |
|---|---|---:|
| 1 | Diagnostic, cadrage et validation des besoins | 2 semaines |
| 2 | Conception fonctionnelle, gouvernance et modèle de données | 2 semaines |
| 3 | Développement du registre, de la planification et du suivi | 4 semaines |
| 4 | Tests, qualité des données et intégration pilote autorisée | 2 semaines |
| 5 | Formation et ajustements | 1 semaine |
| 6 | Lancement pilote après validation institutionnelle | 1 semaine |

## Démarrage local

Prérequis : Node.js LTS et npm.

```bash
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

## Contributions et décisions

Toute évolution doit préserver le périmètre Ali-Sabieh, la traçabilité, la qualité des données, la séparation des rôles et la distinction entre prototype et système opérationnel.


## Modules de démonstration accessibles

- [Registre régional des projets](/projects) — création, consultation, modification, filtres et export CSV.
- [Planification opérationnelle](/planning) — activités, responsables, échéances, livrables et suivi indicatif.
- [Coordination institutionnelle](/coordination) — répertoire indicatif, réunions, comptes rendus, décisions, responsables et échéances.
- [Suivi budgétaire et financier](/finance) — budget initial/révisé, financement sécurisé, engagements, décaissements, dépenses, périodes, sources et justificatifs.
- [Suivi physique des réalisations](/suivi-physique) — quantités prévues/réalisées, unités, périodes, livrables, sources et pièces justificatives.

Ces modules fonctionnent actuellement avec un état temporaire dans le navigateur. Ils ne sont pas connectés à Supabase et ne doivent pas recevoir de données administratives réelles.

## Référentiel de mise en œuvre

- [Cahier des charges](docs/CAHIER-DES-CHARGES.md)
- [Référentiel fonctionnel V1 et critères d'acceptation](docs/REFERENTIEL-FONCTIONNEL-V1.md)
- [Étude comparative de projets GitHub](docs/ETUDE-COMPARATIVE-PROJETS-GITHUB.md)
- [Feuille de route sur 12 semaines](docs/ROADMAP.md)
- [Gouvernance des données](docs/GOUVERNANCE-DES-DONNEES.md)
- [Modèle de données](docs/MODELE-DE-DONNEES.md)
- [Plan de tests](docs/PLAN-DE-TESTS.md)


## Module 6 – Risques et contraintes

Route : `/risques`. Le prototype permet de tenir un registre des risques et contraintes par projet, de renseigner probabilité et impact (échelle indicative de 1 à 5), de documenter les mesures de prévention et de repli, le responsable, l'échéance, la source et le justificatif. Recherche, filtres et opérations locales de création, modification et suppression sont disponibles. Les exemples sont fictifs et conservés temporairement dans le navigateur ; les seuils de criticité doivent être confirmés lors du diagnostic. Ce module ne constitue pas un dispositif institutionnel de validation.


## Module 7 – Indicateurs et suivi-évaluation

Route : `/indicateurs`. Le prototype permet de définir des indicateurs rattachés aux quatre axes du PND ADEEG 2025–2030, de préciser leur définition opérationnelle, niveau de résultat, unité, méthode, sens d'évolution, valeur de référence, cible, désagrégations, fréquence, responsable et source. Les observations sont ajoutées par période et conservées dans un historique avec date, source, justificatif, commentaire et état de traitement. Les valeurs de référence et cibles peuvent rester non renseignées ; la progression vers une cible n'est calculée que si les valeurs nécessaires et le sens d'évolution sont disponibles. Les exemples sont fictifs et l'état reste temporaire dans le navigateur, sans validation institutionnelle ni connexion à Supabase.

- [Cartographie des projets](/cartographie) — registre géographique des sites, coordonnées sourcées et repérage de la zone. Le fond de carte est une vue de contexte ; les points ne sont pas encore superposés.


## Module 9 – Reporting régional

Le prototype `/reporting` présente une maquette de tableau de bord régional, des filtres par période, axe PND, secteur, localité, institution et état des données, une synthèse, une ventilation par axe, un registre filtré et un panneau de complétude/validation. Les fiches affichées sont fictives. À ce stade, les états des pages métiers sont indépendants : le reporting n'est donc pas encore une consolidation persistante intermodules. L'export CSV est disponible et s'ouvre dans Excel ; l'impression du navigateur permet une sortie PDF. La génération XLSX native, la consolidation Supabase et le workflow institutionnel sont des évolutions à réaliser.
