# Cahier des charges – TERRAVISION Ali-Sabieh

## 1. Présentation et positionnement

TERRAVISION est un prototype de plateforme numérique régionale destiné à structurer les informations sur les projets et programmes de développement public dans la région d'Ali-Sabieh. Il illustre un dispositif intégré de gouvernance, de planification, de coordination et de suivi-évaluation.

**Référence académique :** « Conception d’un dispositif intégré de gouvernance, de planification et de suivi-évaluation des projets et programmes de développement public : cas de la région d’Ali-Sabieh ».

La plateforme est un outil d'appui à la conception et au pilotage. Elle ne constitue pas une décision officielle d'adoption, ne crée pas une nouvelle structure administrative et ne remplace ni les systèmes sectoriels ni les responsabilités légales des institutions.

## 2. Problématique et objectif général

La problématique opérationnelle porte sur l'organisation et la circulation d'informations fiables sur les projets publics afin de mieux articuler programmation, coordination des acteurs, suivi des réalisations, suivi des ressources et mesure des résultats.

L'objectif général est de concevoir un dispositif numérique intégré permettant de structurer l'information sur les projets et programmes publics, d'appuyer leur planification et leur coordination, et de faciliter leur suivi physique, financier et évaluatif à l'échelle régionale.

## 3. Objectifs spécifiques

- Constituer un registre régional des projets.
- Centraliser les informations administratives, techniques et financières utiles.
- Relier les projets aux orientations stratégiques du PND ADEEG 2025–2030, selon les référentiels officiels validés.
- Planifier activités, ressources, responsabilités, jalons et échéances.
- Clarifier les acteurs, contributions et circuits de validation.
- Suivre les réalisations physiques et financières sans confondre les deux dimensions.
- Mesurer les résultats à l'aide d'indicateurs documentés.
- Géolocaliser les interventions lorsque les coordonnées sont fiables.
- Identifier les risques, retards, contraintes et mesures correctives.
- Produire des tableaux de bord et rapports périodiques.

## 4. Périmètre

Région d'Ali-Sabieh : Ali-Sabieh-ville, Holl-Holl, Ali-Addé, Assamo et autres localités rurales pertinentes. Les référentiels administratifs et géographiques devront être vérifiés avant intégration.

Secteurs indicatifs : éducation, santé, agriculture, élevage, eau, énergie, infrastructures, emploi, environnement et développement économique et social.

Le périmètre est régional. Une extension à d'autres régions n'est pas incluse dans la première version.

## 5. Alignement stratégique

Le système doit permettre de rattacher les projets aux axes et objectifs du PND ADEEG 2025–2030, à partir d'un référentiel officiel validé :
- diversification économique et transformation structurelle ;
- capital humain ;
- gouvernance ;
- transition écologique et résilience climatique.

Le rattachement stratégique doit être justifié et validé par un utilisateur habilité. La plateforme ne doit pas inférer automatiquement l'alignement d'un projet.

## 6. Modules fonctionnels

### 6.1 Registre régional des projets
Fiche projet : identifiant unique, intitulé, description, justification, objectif, secteur, axe PND, localité, institution porteuse, partenaires, budget, financements, dates, bénéficiaires, statut, source, date de référence et pièces justificatives.

### 6.2 Planification opérationnelle
Objectifs, résultats attendus, activités, tâches, calendrier, jalons, ressources, responsables et dépendances. Prévoir une vue chronologique et, à terme, un diagramme de Gantt. Les dates prévues et réelles doivent être distinctes.

### 6.3 Coordination institutionnelle
Référentiel des acteurs, rôles, matrice de responsabilités, réunions, décisions, recommandations, responsables d'action, échéances et suivi de leur exécution.

### 6.4 Suivi financier
Distinguer budget initial, budget révisé, financement sécurisé, engagements, décaissements et dépenses. Chaque montant doit être associé à une devise, une période, une source et un statut de validation. Les montants inconnus restent non renseignés.

### 6.5 Suivi physique
Activités prévues et réalisées, livrables, quantités, unités, taux d'avancement, dates de constat, preuves documentaires, photos et coordonnées géographiques si disponibles. Le taux d'avancement doit reposer sur une méthode documentée.

### 6.6 Risques et contraintes
Registre des risques, probabilité, impact, niveau, responsable, mesures préventives, actions correctives, échéance et état de traitement.

### 6.7 Suivi-évaluation
Indicateurs, définition opérationnelle, niveau de résultat, unité, valeur de référence, date de référence, cible, échéance, valeur observée, période, méthode de calcul, désagrégation, source, fréquence et responsable.

### 6.8 Cartographie
Carte des projets géolocalisés, filtres par secteur, localité, institution et statut. Les projets sans coordonnées restent consultables dans le registre. La source et la précision des coordonnées doivent être documentées.

### 6.9 Tableau de bord et rapports
Nombre de projets, statuts, budgets, financements, exécution financière, avancement physique, répartition sectorielle et territoriale, alertes et complétude des données. Exports PDF, Excel et CSV selon droits. Chaque rapport précise son périmètre, sa période, sa date de génération et le statut des données.

### 6.10 Assistant intelligent – phase ultérieure
Recherche en langage naturel, synthèse documentaire et détection d'anomalies. Toute proposition automatisée doit être vérifiée par un utilisateur habilité. Aucune décision publique ne peut être automatisée par l'assistant.

## 7. Utilisateurs et habilitations proposées

- Administrateur technique : comptes, paramètres et sécurité.
- Coordinateur régional : suivi de la complétude et préparation des synthèses.
- Correspondant institutionnel : transmission des informations de son institution.
- Responsable de projet : actualisation des activités, résultats, risques et justificatifs.
- Validateur désigné : contrôle et validation dans le périmètre de son mandat.
- Lecteur autorisé : consultation des informations autorisées.

Les rôles réels, délégations et circuits de validation doivent être convenus avec les institutions concernées. La séparation saisie/validation/consultation et la journalisation des opérations sont obligatoires.

## 8. Cycle de vie des données

Brouillon → soumis → contrôlé → validé ou retourné/rejeté → archivé.

Toute mise à jour doit comporter une période de référence, une source, une date, un contributeur et, lorsque requis, une pièce justificative. Les corrections doivent conserver un historique.

## 9. Exigences de qualité et sécurité

- Authentification individuelle et contrôle d'accès par rôle.
- Principe du moindre privilège.
- Journal d'audit et traçabilité des validations.
- Sauvegardes et tests de restauration.
- Protection des pièces jointes et des secrets.
- Données provisoires, soumises, validées et non renseignées clairement distinguées.
- Minimisation des données personnelles.
- Exports soumis aux droits d'accès.
- Politiques RLS vérifiées avant connexion à une base Supabase.

## 10. Règles de gestion

1. Une donnée absente ne vaut jamais zéro.
2. Tout indicateur comporte une définition, une unité, une méthode et une source.
3. Tout suivi financier est daté et rattaché à un projet et à une catégorie financière.
4. Les budgets, engagements, décaissements et dépenses ne sont pas interchangeables.
5. Toute validation conserve l'identité du validateur et la date.
6. Les données de démonstration sont fictives et identifiées comme telles.
7. Les données sources restent sous la responsabilité des institutions productrices.
8. La plateforme ne se substitue pas aux responsabilités institutionnelles.

## 11. Livrables

- Module de registre des projets.
- Module de planification.
- Module de coordination institutionnelle.
- Suivi physique et financier.
- Module de suivi-évaluation.
- Tableau de bord régional.
- Cartographie interactive.
- Gestion des utilisateurs et des rôles.
- Production des rapports.
- Documentation technique et guide utilisateur.
- Prototype fonctionnel.
- Rapport de tests et de validation.
- Dictionnaire des données et procédures de gouvernance.

## 12. Calendrier prévisionnel

| Phase | Activités | Durée |
|---|---|---:|
| 1 | Diagnostic, cadrage et validation des besoins | 2 semaines |
| 2 | Conception fonctionnelle, gouvernance et modèle de données | 2 semaines |
| 3 | Développement de la base et des modules prioritaires | 4 semaines |
| 4 | Tests et intégration de données pilotes autorisées | 2 semaines |
| 5 | Formation et ajustements | 1 semaine |
| 6 | Lancement pilote après validation institutionnelle | 1 semaine |
| **Total indicatif** | | **12 semaines** |

## 13. Indicateurs de performance

Couverture du registre, complétude des fiches, actualisation dans les délais, part des données sourcées et validées, couverture du suivi physique et financier, délai de validation, production des rapports dans les délais et disponibilité du système. Les valeurs de référence et cibles seront définies après diagnostic initial.

## 14. Pérennisation

Prévoir la formation, la maintenance, la documentation, les sauvegardes, un responsable fonctionnel, des correspondants sectoriels et une procédure de mise à jour. Les coûts récurrents, les ressources humaines, l'hébergement et les responsabilités de gestion doivent être évalués avant un éventuel déploiement.

## 15. Limites et conditions de mise en service

Le prototype initial ne constitue pas une plateforme opérationnelle. La mise en service exige notamment : validation institutionnelle, données pilotes autorisées, configuration sécurisée de la base, politiques d'accès testées, comptes réels, sauvegardes, formation, documentation et procès-verbal de recette.
