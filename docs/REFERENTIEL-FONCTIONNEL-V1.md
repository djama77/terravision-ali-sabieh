# Référentiel fonctionnel V1 – TERRAVISION Ali-Sabieh

Ce document traduit le cahier des charges en périmètre logiciel vérifiable. Il complète le cahier des charges et sert de référence pour prioriser les développements.

## 1. Périmètre et règles transversales

- Zone unique : région d'Ali-Sabieh ; localités de référence à confirmer avec les autorités et référentiels officiels.
- Langue : français.
- Devise de présentation : FDJ ; le schéma conserve un code devise explicite.
- Toute donnée doit pouvoir être associée à une source, une date de référence, un auteur et un statut de validation lorsque cela s'applique.
- Une valeur inconnue est stockée comme NULL et présentée « Non renseignée » ; elle ne doit jamais être convertie en zéro.
- Les données de démonstration doivent porter un identifiant ou une mention DEMO et être séparées des données pilotes autorisées.
- Les données prévisionnelles, engagées, mobilisées, décaissées et dépensées sont des notions distinctes.
- L'état d'exécution d'un projet est distinct de son état de validation.
- Les suppressions de données métier doivent être contrôlées et historisées ; privilégier l'archivage pour les données validées.

## 2. Modules et critères d'acceptation

### M01 – Registre régional des projets
Fiche : code unique, intitulé, description, justification, secteur, axe PND, objectif PND, institution porteuse, partenaires, localités, dates prévues/réelles, bénéficiaires, budget et source de financement, statut d'exécution, validation, références et pièces justificatives.
Acceptation : création, consultation, mise à jour, recherche, filtres, contrôle d'unicité du code, export CSV ; données manquantes explicites.

### M02 – Planification des projets
Objets : résultats, activités, tâches, responsables, dates, jalons, livrables, ressources et dépendances.
Acceptation : activités rattachées à un projet, contrôle des dates, suivi des responsabilités, visualisation chronologique ; diagramme de Gantt et dépendances à livrer dans une version ultérieure.

### M03 – Coordination institutionnelle
Objets : institutions, partenaires, réunions, participants, décisions, recommandations, responsables et échéances.
Acceptation : compte rendu de réunion et suivi des décisions jusqu'à clôture, avec historique.

### M04 – Suivi budgétaire et financier
Objets distincts : budget initial/révisé, financement sécurisé, engagement, décaissement et dépense ; période, source, pièce justificative et validation.
Acceptation : calcul des ratios uniquement lorsque numérateur et dénominateur sont connus et comparables ; aucune confusion entre financement annoncé et sécurisé.

**Prototype réalisé :** interface `/finance` avec saisie et consultation de six catégories, période, devise, source, référence de justificatif, commentaire et état indicatif. Les agrégats financiers ne sont pas calculés afin d'éviter les doubles comptes entre périodes ou catégories. Données temporaires en mémoire navigateur, sans validation réelle.

### M05 – Suivi physique
Objets : activité/réalisation, quantité prévue, quantité réalisée, unité, période, date, preuve, observation, responsable et statut de validation.
Acceptation : historique périodique des réalisations ; pièces et photos associées lorsque autorisées ; taux calculé uniquement si quantités prévues et réalisées sont connues, unité et période comparables et quantité prévue strictement positive. Les dépassements supérieurs à 100 % sont signalés pour vérification, jamais plafonnés silencieusement.

**Prototype réalisé :** interface `/suivi-physique` avec saisie, modification, suppression et filtres des mises à jour ; quantités prévues/réalisées, unité, période, source, justificatif, responsable et observation. Les données sont fictives et temporaires dans le navigateur ; aucun workflow de validation institutionnelle ni stockage durable n'est disponible.

### M06 – Risques et contraintes
Objets : risque, cause, probabilité, impact, niveau, mesure préventive, action corrective, responsable, échéance et état.
Acceptation : registre filtrable et alertes de suivi ; aucune décision automatique de gestion du risque.

### M07 – Suivi-évaluation et indicateurs
Objets : indicateur, définition, formule, unité, désagrégation, valeur de référence, cible, période, observation, source, responsable et validation.
Acceptation : dictionnaire commun, observations datées, traçabilité des valeurs et affichage des données non disponibles.

### M08 – Cartographie
Objets : projet, site, localité, latitude/longitude, source et précision des coordonnées.
Acceptation : filtres par secteur, localité, institution et statut ; coordonnées inconnues non inventées et carte non utilisée pour inférer une localisation.

### M09 – Tableaux de bord et rapports
Objets : indicateurs de portefeuille, période, filtres, date d'extraction et version du rapport.
Acceptation : rapports mensuels, semestriels et annuels ; exports CSV d'abord, PDF/Excel après validation des modèles et calculs. Tous les agrégats affichent leur couverture et les valeurs manquantes.

### M10 – Assistant intelligent
Fonctions envisagées : recherche documentaire, synthèse de rapports, repérage de données contradictoires et aide à la rédaction.
Acceptation future : réponses fondées sur les données accessibles, références aux sources, signalement des limites et validation humaine obligatoire. L'assistant ne valide pas les données et ne prend aucune décision administrative.

## 3. Profils et droits cibles

| Profil | Consultation | Saisie | Validation | Administration |
|---|---|---|---|---|
| Administrateur général / technique | Tous périmètres autorisés | Paramétrage | Selon mandat explicite | Oui |
| Administrateur régional | Données régionales | Gestion régionale | Selon délégation | Paramétrage régional |
| Responsable sectoriel | Données autorisées | Projets et suivi sectoriels | Non par défaut | Non |
| Responsable de projet | Projets affectés | Activités et mises à jour | Soumission | Non |
| Validateur institutionnel | Périmètre institutionnel | Corrections / retours | Oui dans son périmètre | Non |
| Lecteur | Données publiables autorisées | Non | Non | Non |

Les droits effectifs doivent être définis avec les institutions. Le rôle technique ne confère pas automatiquement une autorité de validation institutionnelle.

## 4. Workflow de validation

Brouillon → Soumis → Validé ou Retourné pour correction → Soumis à nouveau. L'archivage est distinct de la validation. Chaque transition enregistre utilisateur, date, statut précédent et nouveau statut, commentaire éventuel.

## 5. Contrôles de qualité minimaux

- Code projet unique.
- Cohérence des dates (fin ≥ début).
- Montants et quantités non négatifs.
- Pourcentage compris entre 0 et 100.
- Période, unité et source documentées pour les observations.
- Dénominateur connu avant calcul d'un taux.
- Aucune addition de montants de devises ou de périodes incompatibles.
- Journal des corrections et validations.
- Indicateurs de complétude accompagnés de leur dénominateur.

## 6. Sécurité et mise en production

L'activation de l'authentification, des politiques Row Level Security (RLS), des sauvegardes et des règles de stockage est un prérequis à toute utilisation de données réelles. La migration SQL existante constitue un schéma initial, pas une configuration de production. Les politiques d'accès doivent être revues et testées par profil avant connexion du frontend.

## 7. Ordre de livraison proposé

1. Référentiels et registre projets.
2. Planification et jalons.
3. Coordination et risques.
4. Suivi physique et financier.
5. Indicateurs et observations.
6. Cartographie.
7. Rapports et tableaux de bord.
8. Assistant intelligent, uniquement après stabilisation et gouvernance des données.


## Module 6 – Gestion des risques et contraintes

**Fonctions du prototype :** registre des risques/contraintes rattachés à un projet ; catégories (technique, financière, calendrier, institutionnelle, logistique, ressources humaines, environnement/climat, sociale, sécuritaire, autre) ; description factuelle ; probabilité et impact sur une échelle indicative de 1 à 5 ; score P × I ; niveau indicatif ; mesures de prévention/réduction et de repli/correction ; responsable, échéance, état de traitement, source et justificatif ; recherche, filtres et gestion locale des fiches.

**Règles de gestion :** un score est affiché uniquement si probabilité et impact sont tous deux renseignés. Les seuils de criticité sont provisoires et doivent être validés après diagnostic. Un risque (événement incertain) est distingué d'une contrainte (difficulté déjà présente). Le statut de traitement ne vaut pas validation institutionnelle. Les données de démonstration sont fictives et temporaires dans le navigateur ; persistance, journal d'audit, notifications et workflow institutionnel ne sont pas encore implémentés.


### Module 7 – Indicateurs et suivi-évaluation : prototype réalisé
L'interface `/indicateurs` permet de créer, modifier, rechercher et filtrer des indicateurs par axe PND ADEEG et niveau de résultat. La fiche comprend code unique, intitulé, définition opérationnelle, objectif stratégique, axe, niveau (intrant, activité, produit, effet, impact), unité, référence et date, cible et échéance, sens d'évolution, formule, désagrégation, fréquence, responsable et source attendue. Chaque indicateur accepte plusieurs observations datées, rattachées à une période, avec valeur éventuellement inconnue, source, justificatif, commentaire et état de traitement. L'historique n'est pas écrasé lors d'une nouvelle observation.

**Règles de calcul :** une valeur absente reste NULL / « Non renseignée ». La progression n'est calculée que si référence, cible, dernière observation et sens d'évolution sont renseignés et cohérents ; les cas non calculables sont explicitement signalés. Les valeurs supérieures à 100 % ne sont pas plafonnées. Les données d'exemple sont fictives et temporaires en mémoire navigateur ; aucune validation institutionnelle, persistance, authentification ou connexion Supabase n'est active.


### Module 8 – Cartographie : prototype réalisé
Le module `/cartographie` permet d'enregistrer un site d'intervention et de le rattacher à un projet, une localité, un secteur et un statut. La fiche peut contenir latitude, longitude, source et précision de localisation. Les coordonnées sont facultatives, mais lorsqu'elles sont renseignées, les deux valeurs sont requises et contrôlées dans les plages géographiques usuelles. La carte intégrée sert uniquement de vue de contexte ; les fiches ne sont pas encore représentées par des marqueurs sur la carte. Les exemples sont fictifs, sans coordonnées, et les données restent temporaires dans le navigateur.


### Module 9 – Reporting régional
Le module `/reporting` propose une maquette de restitution mensuelle, semestrielle et annuelle, avec filtres par axe du PND, secteur, localité, institution, période et statut de données. Il comprend une synthèse, une ventilation par axe, un registre consolidé de démonstration, un contrôle de complétude et un état de validation. Les données affichées sont explicitement fictives et ne sont pas agrégées depuis les pages métiers, dont les états restent locaux et indépendants dans cette version. Export CSV compatible Excel et impression navigateur vers PDF disponibles ; export XLSX natif et consolidation intermodules à développer.
