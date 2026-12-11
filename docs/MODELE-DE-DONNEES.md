# Modèle conceptuel des données

## 1. Objectif

Ce document décrit les principales entités nécessaires au pilotage du portefeuille régional. Il sert de référence pour la migration PostgreSQL initiale et devra être ajusté après validation des besoins et du dictionnaire de données.

## 2. Entités principales

| Entité | Rôle | Relations principales |
|---|---|---|
| Institutions | Services, ministères, agences et partenaires | Porteurs, contributeurs ou financeurs |
| Profils utilisateurs | Comptes et rôles applicatifs | Rattachés à une institution |
| Projets | Portefeuille régional | Institution porteuse, activités, suivis, indicateurs |
| Localisations | Sites ou localités d'intervention | Rattachées aux projets |
| Activités | Décomposition opérationnelle | Rattachées à un projet |
| Jalons | Échéances et livrables clés | Rattachés à un projet ou une activité |
| Suivis physiques | Réalisations observées à une date : livrable, quantité prévue/réalisée, unité, période, source et justificatif | Projet ou activité |
| Suivis financiers | Budget initial/révisé, financement sécurisé, engagement, décaissement, dépense | Projet et période, source, devise et validation |
| Indicateurs | Définitions et méthodes de mesure | Projet ou programme |
| Observations d'indicateurs | Valeurs mesurées à une période | Indicateur et source |
| Risques | Contraintes et mesures de réponse | Projet |
| Réunions | Coordination institutionnelle | Participants et actions |
| Actions de coordination | Décisions à exécuter | Réunion, responsable |
| Documents | Références documentaires et justificatifs | Projet ou enregistrement métier |
| Journal d'audit | Historique des opérations | Utilisateur et objet concerné |

## 3. Relations conceptuelles

- Une institution peut porter plusieurs projets.
- Un projet peut comporter plusieurs localisations, activités, indicateurs, risques et suivis.
- Une activité peut comporter plusieurs jalons et mises à jour physiques.
- Un indicateur peut comporter plusieurs observations datées.
- Une réunion peut produire plusieurs décisions et actions.
- Chaque mise à jour métier doit conserver sa source, sa période, son auteur et son statut de validation.

## 4. Champs essentiels d'une fiche projet

- identifiant unique ;
- titre et résumé ;
- justification et objectif ;
- axe et objectif stratégique de rattachement ;
- secteur et sous-secteur ;
- institution porteuse et partenaires ;
- localité(s) et coordonnées, si disponibles ;
- dates prévues et dates réelles ;
- budget estimatif, financement sécurisé et devise ;
- bénéficiaires prévus et réalisés, si mesurés ;
- statut opérationnel ;
- source de l'information et date de dernière actualisation ;
- statut de validation.

## 5. Règles de modélisation

1. Utiliser des identifiants techniques stables et des codes métier lisibles.
2. Stocker les montants en type numérique décimal, jamais en texte.
3. Stocker les dates de suivi avec une période de référence explicite.
4. Conserver les valeurs inconnues à NULL et les expliquer dans l'interface.
5. Ne pas écraser l'historique des observations périodiques.
6. Distinguer budget initial, budget révisé, financement sécurisé, engagement, décaissement et dépense. Ne pas additionner ces catégories entre elles ; vérifier la compatibilité des périodes et devises avant tout ratio ou agrégat.
7. Stocker les coordonnées en latitude/longitude seulement si leur source et leur précision sont connues.
8. Ne pas confondre réalisation physique, dépense et résultat de développement.
9. Calculer un taux physique uniquement si quantité prévue > 0, quantité réalisée connue, unité et période comparables ; conserver les valeurs brutes et signaler tout taux supérieur à 100 % pour vérification.
10. Une quantité non renseignée reste NULL et ne vaut jamais zéro.

## 6. Indicateurs : dictionnaire minimal

Chaque indicateur doit documenter :
- code et intitulé ;
- définition opérationnelle ;
- niveau (intrant, activité, produit, effet ou impact) ;
- unité de mesure ;
- désagrégations pertinentes ;
- valeur de référence et date ;
- cible et échéance ;
- méthode de calcul ;
- source et fréquence ;
- responsable de production ;
- limites méthodologiques.

## 7. Migration initiale

La migration supabase/migrations/001_initial_schema.sql propose un premier schéma PostgreSQL. Elle n'est pas à exécuter sur une base de production avant revue technique, définition des politiques d'accès, configuration des secrets et validation institutionnelle.


## 8. Registre des risques et contraintes

Champs conceptuels recommandés : identifiant, projet associé, nature (risque ou contrainte), catégorie, description factuelle, probabilité (1–5, nullable), impact (1–5, nullable), score indicatif calculé uniquement si les deux valeurs sont connues, mesures de prévention/réduction, mesure de repli/correction, responsable, échéance, état de traitement, source, référence justificative, date de mise à jour et historique des changements.

Le score P × I est un outil de priorisation et non une mesure absolue. Les seuils faible/modéré/élevé/critique doivent être définis avec les acteurs au cours du diagnostic. Une absence d'évaluation reste inconnue et ne vaut pas zéro. Une contrainte existante doit être décrite comme un fait observé, sans la qualifier automatiquement de risque.


## 9. Modèle détaillé des indicateurs et observations

**Indicateur :** identifiant, code unique, intitulé, définition opérationnelle, axe et objectif stratégique, niveau de résultat (intrant, activité, produit, effet, impact), unité, sens d'évolution, valeur de référence et date, cible et échéance, méthode/formule, désagrégations, fréquence, responsable, source attendue.

**Observation d'indicateur :** identifiant, indicateur associé, valeur numérique nullable, période de référence, date d'observation, source, référence justificative, commentaire/limite méthodologique, état de traitement, auteur et horodatage dans la cible technique.

Une définition peut comporter plusieurs observations. Une nouvelle observation ne remplace pas les précédentes. Une valeur inconnue reste NULL. La progression vers une cible n'est calculée que si la référence, la cible et l'observation sont disponibles, les unités et périodes sont comparables, le sens d'évolution est explicite et la cible diffère de la référence. Les valeurs hors plage attendue sont signalées pour examen et ne sont pas corrigées automatiquement. Les exemples de prototype ne sont pas des indicateurs officiels ni des valeurs observées dans la région.


## 10. Modèle détaillé de la cartographie

**Site d'intervention :** identifiant, projet associé, nom du site, localité, secteur, statut, latitude nullable, longitude nullable, source de localisation, précision/méthode, date de mise à jour et auteur dans la cible technique.

Les deux coordonnées doivent être renseignées ensemble. Latitude comprise entre −90 et 90 ; longitude comprise entre −180 et 180. Toute coordonnée doit être accompagnée d'une source et, si possible, d'une précision. Une localité textuelle ne permet pas de déduire automatiquement la position exacte d'un ouvrage ou d'un projet. Les points non géolocalisés restent dans le registre sans être placés sur la carte.


## 11. Reporting et consolidation (cible)

Le modèle de reporting devra agréger les données sources sans recopier manuellement les valeurs des modules métiers. Entités cibles :
- **reporting_period** : type (mois, semestre, année), date de début/fin, libellé et statut de clôture.
- **report_snapshot** : identifiant, période, filtres appliqués, date de génération, auteur, version, statut (brouillon, soumis, validé, publié, archivé) et référence aux sources.
- **report_snapshot_line** : indicateur/projet, dimensions (axe, secteur, localité, institution), valeur, unité, période, statut de validation, source et note méthodologique.
- **data_quality_issue** : objet source, champ concerné, type d'anomalie, gravité, statut, responsable et date de résolution.

Les instantanés de rapport doivent conserver la traçabilité des valeurs utilisées à la date de génération. La consolidation doit distinguer données manquantes, à vérifier, soumises, validées et retournées. Une valeur manquante n'est jamais zéro. Les sommes financières ne doivent agréger que des catégories homogènes, de même devise, période et définition ; budget, financement, engagement, décaissement et dépense restent distincts.
