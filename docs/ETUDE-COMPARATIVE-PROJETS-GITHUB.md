# Étude comparative – Projets open source de référence

## Objet

Cette note documente les inspirations fonctionnelles retenues pour TERRAVISION – Ali-Sabieh. L'objectif n'est pas de reproduire une application existante, mais d'identifier des pratiques éprouvées et de les adapter à un dispositif régional de pilotage des projets publics.

## Références examinées

### 1. OpenProject – gestion de portefeuille et planification
Dépôt : https://github.com/opf/openproject

Pratiques utiles :
- structuration d'un portefeuille de projets ;
- planification des tâches et jalons ;
- vues chronologiques et diagrammes de Gantt ;
- suivi des coûts, des délais et des responsabilités ;
- workflows et collaboration.

Adaptation TERRAVISION : fiches projets, activités, jalons, responsables, échéances, suivi des retards et vues de portefeuille. Les fonctions trop complexes de gestion agile ne sont pas prioritaires.

### 2. Hikaya Activity – suivi des activités et indicateurs
Dépôt : https://github.com/hikaya-io/activity

Pratiques utiles :
- articulation entre projets, activités et indicateurs ;
- suivi des résultats et tableaux de bord ;
- structuration de données de suivi-évaluation adaptées aux organisations de développement.

Adaptation TERRAVISION : chaîne projet → résultat → activité → indicateur → observation périodique → source de vérification. La définition des indicateurs, leur unité, leur période et leur source seront obligatoires.

### 3. Hikaya Indicator Library – référentiel d'indicateurs
Dépôt : https://github.com/hikaya-io/indicator-library

Pratiques utiles :
- bibliothèque d'indicateurs standardisés ;
- définitions et métadonnées réutilisables ;
- réduction des incohérences dans la formulation des indicateurs.

Adaptation TERRAVISION : dictionnaire régional d'indicateurs, avec définition, formule, unité, désagrégation, fréquence, source, responsable, valeur de référence et cible. Les indicateurs ne seront pas importés automatiquement sans examen de leur pertinence locale.

### 4. Plane – organisation du travail et vues opérationnelles
Dépôt : https://github.com/makeplane/plane

Pratiques utiles :
- organisation des tâches ;
- vues par statut et priorité ;
- tableaux de travail simples ;
- suivi des éléments en cours et des blocages.

Adaptation TERRAVISION : vues de suivi des activités, filtres par institution, secteur, localité, statut et échéance. Le modèle sera simplifié pour des utilisateurs institutionnels non spécialistes des méthodes agiles.

## Matrice d'adaptation

| Besoin de TERRAVISION | Inspiration | Adaptation régionale |
|---|---|---|
| Portefeuille régional | OpenProject | Registre unique des projets publics d'Ali-Sabieh |
| Planification | OpenProject | Activités, jalons, calendrier, responsables et dépendances |
| Suivi physique | OpenProject / Activity | Réalisations datées, unités, preuves et validation |
| Suivi-évaluation | Hikaya Activity | Résultats, indicateurs, observations et sources |
| Référentiel d'indicateurs | Indicator Library | Dictionnaire contextualisé au PND ADEEG 2025–2030 |
| Gestion des blocages | Plane | Risques, contraintes, décisions et actions correctives |
| Tableaux de bord | OpenProject / Activity | Synthèses régionales par secteur, localité, statut et période |

## Principes de conception retenus

1. Un registre régional unique, mais des responsabilités de saisie et de validation clairement attribuées.
2. Une fiche projet reliée à sa planification, son suivi physique, son suivi financier et ses indicateurs.
3. Une distinction stricte entre prévisionnel, réalisé, engagé, décaissé et dépensé.
4. Toute donnée de suivi doit être datée, sourcée et rattachée à une période.
5. Une donnée absente reste « Non renseignée » ; elle ne vaut jamais zéro.
6. Les statuts brouillon, soumis, validé, retourné et archivé sont distincts.
7. Les données de démonstration sont fictives et ne doivent pas être présentées comme des données officielles.
8. Le prototype ne remplace ni les systèmes sectoriels ni les mandats des institutions.

## Ce qui différencie TERRAVISION

TERRAVISION n'est pas un clone d'outil de gestion d'entreprise ou de développement logiciel. Il vise le pilotage territorial de projets publics à l'échelle de la région d'Ali-Sabieh. Son modèle doit notamment intégrer :
- les localités et zones d'intervention régionales ;
- le rattachement au PND ADEEG 2025–2030 ;
- les institutions porteuses et partenaires ;
- les circuits institutionnels de transmission et de validation ;
- les indicateurs de résultats et les rapports périodiques ;
- la traçabilité et la qualité des données administratives.

## Limites de l'étude comparative

Les dépôts cités servent de références d'inspiration fonctionnelle. Cette note ne constitue ni un audit exhaustif de leur code, ni une validation de compatibilité technique, ni une autorisation de réutiliser leurs composants. Toute réutilisation de code devra faire l'objet d'une vérification de licence, d'attribution, de sécurité et de compatibilité technique.

## Références

- OpenProject : https://github.com/opf/openproject
- Hikaya Activity : https://github.com/hikaya-io/activity
- Hikaya Indicator Library : https://github.com/hikaya-io/indicator-library
- Plane : https://github.com/makeplane/plane
