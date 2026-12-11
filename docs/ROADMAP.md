# Feuille de route – TERRAVISION Ali-Sabieh

La durée cible du cahier des charges est de 12 semaines : 2 semaines de diagnostic, 2 semaines de conception, 4 semaines de développement, 2 semaines de tests, 1 semaine de formation et 1 semaine de décision de lancement pilote. Cette durée reste indicative et dépend des validations institutionnelles, des ressources et de la disponibilité des données.

## Phase 1 – Diagnostic et cadrage (semaines 1–2)
- Identifier institutions, acteurs, sources de données et circuits existants.
- Examiner documents de planification, projets, budgets et rapports disponibles.
- Conduire entretiens et, si nécessaire, questionnaire.
- Cartographier acteurs, besoins, contraintes et pratiques.
**Livrables :** diagnostic, cartographie des acteurs, note de cadrage.

## Phase 2 – Conception fonctionnelle et technique (semaines 3–4)
- Valider les processus cibles sans présumer de l'absence ou de la défaillance des dispositifs existants.
- Valider référentiels, dictionnaire de données, rôles, workflow et indicateurs.
- Concevoir architecture, maquettes, modèle de données et sécurité.
**Livrables :** cahier des charges validé, modèle de données, maquettes, matrice des droits.

## Phase 3 – Développement du prototype (semaines 5–8)
1. Registre régional des projets et référentiels.
2. Planification, activités, jalons et responsabilités.
3. Coordination, réunions, décisions et risques.
4. Suivi physique et financier.
5. Indicateurs et observations.
6. Cartographie, tableaux de bord et rapports.
7. Assistant intelligent uniquement comme évolution conditionnée à la qualité et à la gouvernance des données.
**Livrables :** prototype de test, documentation technique et jeu de démonstration clairement fictif.

## Phase 4 – Tests et intégration pilote (semaines 9–10)
- Tester fonctions, calculs, données manquantes, exports et sécurité.
- Vérifier les permissions de chaque profil et les politiques RLS.
- Importer uniquement des données pilotes autorisées.
- Corriger et documenter les anomalies.
**Livrables :** rapport de tests, registre des anomalies, jeu pilote documenté.

## Phase 5 – Formation et ajustements (semaine 11)
- Former les utilisateurs pilotes et correspondants.
- Tester les procédures de mise à jour, validation et restitution.
- Recueillir les retours et actualiser les guides.
**Livrables :** guide utilisateur, supports et compte rendu.

## Phase 6 – Décision de lancement pilote (semaine 12)
- Vérifier sécurité, sauvegardes, responsabilités et disponibilité du support.
- Faire valider le périmètre et les rôles par les autorités compétentes.
- Réaliser la recette et documenter les réserves.
**Livrables :** procès-verbal de recette et décision formelle de lancement, report ou corrections.

## État technique constaté
- Dépôt GitHub et documentation de cadrage disponibles.
- Registre des projets : prototype frontend avec état temporaire navigateur.
- Planification : prototype frontend avec état temporaire navigateur.
- Coordination institutionnelle : prototype frontend avec répertoire indicatif, réunions, comptes rendus et actions liées ; état temporaire navigateur.
- Suivi budgétaire et financier : prototype frontend avec six catégories financières, périodes, sources, justificatifs et état de validation indicatif ; état temporaire navigateur.
- Suivi physique : prototype frontend avec quantités prévues/réalisées, unités, périodes, livrables, sources et justificatifs ; taux calculé uniquement si les données sont comparables ; état temporaire navigateur.
- Schéma SQL initial : présent mais non exécuté sur une base Supabase.
- Authentification et politiques RLS : non configurées pour la production.
- Risques : prototype frontend disponible à `/risques`, état temporaire navigateur.
- Indicateurs et suivi-évaluation : prototype frontend disponible à `/indicateurs`, définitions et observations historisées localement ; état temporaire navigateur.
- Cartographie et rapports : à développer ou compléter.
- Assistant intelligent : hors périmètre de la première version opérationnelle.

## Dépendances critiques
Disponibilité des données et documents ; désignation des correspondants ; autorisations d'accès ; validation des référentiels ; configuration Supabase et RLS ; hébergement, sauvegarde, maintenance et formation.


## Module livré – Gestion des risques et contraintes
- Interface prototype disponible à `/risques` : registre par projet, catégorie, description factuelle, probabilité, impact, score indicatif, niveau de criticité, prévention, mesure de repli, responsable, échéance, source et justificatif.
- Recherche, filtres, création, modification et suppression en mémoire navigateur.
- Seuils et échelles à confirmer avec les acteurs pendant le diagnostic ; aucun risque fictif ne doit être interprété comme un fait régional.
- Persistance, authentification, droits, historique d'évolution et alertes automatiques restent à développer.


## Module livré – Indicateurs et suivi-évaluation
- Interface prototype disponible à `/indicateurs` : dictionnaire d'indicateurs, rattachement aux quatre axes du PND ADEEG 2025–2030, objectif stratégique, niveau de résultat, unité, référence, cible, sens d'évolution, formule, désagrégation, fréquence, responsable et source.
- Ajout d'observations datées par période, avec source, justificatif, commentaire et état de traitement ; historique conservé localement.
- La progression vers une cible n'est calculée que si la référence, la cible, la dernière observation et le sens d'évolution sont connus et compatibles. Les valeurs manquantes ne sont jamais remplacées par zéro.
- Les exemples sont fictifs ; les valeurs de référence et cibles réelles doivent être définies après diagnostic et validation documentaire. Persistance, authentification, audit et workflow institutionnel restent à développer.


## Module 8 – Cartographie : prototype réalisé
- Interface `/cartographie` avec registre des sites d'intervention, association à un projet, localité, secteur et statut.
- Saisie facultative de latitude/longitude, avec contrôle des plages et obligation de fournir les deux coordonnées ensemble.
- Source et précision de localisation documentées ; aucune coordonnée inventée ou déduite du nom d'une localité.
- Carte de contexte intégrée ; les marqueurs dynamiques et les filtres géographiques sur carte restent à développer.
- Données de démonstration fictives, non géolocalisées et conservées temporairement dans le navigateur.


## Module 9 – Reporting régional : maquette intégrée
- Page `/reporting` reliée au menu principal.
- Filtres : période mensuelle/semestrielle/annuelle, axe PND, secteur, localité, institution, statut et recherche.
- Maquette de synthèse, ventilation par axe, registre de suivi et panneau de qualité/validation.
- Export CSV compatible Excel et impression navigateur vers PDF.
- Limites explicites : données de démonstration fictives ; pas encore de consolidation intermodules, de stockage centralisé ni d'export XLSX natif.
- Étape suivante : service de consolidation connecté à une base persistante, règles de calcul documentées, génération XLSX/PDF structurée et workflow de validation.
