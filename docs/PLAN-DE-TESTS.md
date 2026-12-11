# Plan de tests et de validation – TERRAVISION

## 1. Objectif

Vérifier que le prototype répond aux besoins fonctionnels prioritaires et respecte les règles de qualité, de sécurité et de traçabilité. Les tests doivent être consignés avec date, version, environnement, résultat et preuve.

## 2. Scénarios fonctionnels

| ID | Scénario | Résultat attendu |
|---|---|---|
| T01 | Consulter le tableau de bord | Les indicateurs et leur période sont visibles |
| T02 | Rechercher un projet | Les résultats correspondent aux critères |
| T03 | Filtrer par secteur ou localité | Le portefeuille est filtré sans perte de données |
| T04 | Créer une fiche projet | Les champs obligatoires sont contrôlés |
| T05 | Enregistrer une activité et une échéance | L'activité est liée au bon projet |
| T06 | Ajouter un suivi physique | La période, la source et le statut sont conservés |
| T07 | Ajouter un suivi financier | Les catégories financières restent distinctes |
| T08 | Enregistrer une observation d'indicateur | Définition, unité, valeur et source sont liées |
| T09 | Soumettre une mise à jour | Le statut devient « soumis » |
| T10 | Valider ou retourner une mise à jour | Le validateur et la date sont tracés |
| T11 | Consulter une carte | Les projets géolocalisés sont affichés correctement |
| T12 | Générer un rapport | Le rapport précise périmètre, période et statut des données |

## 3. Tests de qualité des données

- valeur manquante affichée comme non renseignée, jamais comme zéro ;
- montant négatif refusé sauf cas explicitement autorisé et documenté ;
- date de fin antérieure à la date de début signalée ;
- indicateur sans unité ou définition non publiable ;
- observation sans période ou source signalée ;
- doublon de code projet refusé ;
- coordonnées hors plage refusées ;
- mise à jour ancienne signalée comme non actualisée.

## 4. Tests de sécurité

- utilisateur non connecté ne peut pas accéder aux données protégées ;
- un correspondant ne consulte que le périmètre autorisé ;
- un responsable de projet ne peut pas valider sa propre mise à jour si séparation des tâches activée ;
- un lecteur ne peut pas modifier les données ;
- un utilisateur désactivé ne peut plus se connecter ;
- les opérations sensibles sont journalisées ;
- les fichiers non autorisés sont rejetés.

## 5. Tests de non-régression

Après chaque évolution, rejouer les scénarios essentiels du registre, des filtres, des calculs de synthèse, des statuts et des exports.

## 6. Fiche de résultat

Pour chaque test, consigner :
- identifiant du test ;
- version et environnement ;
- date et testeur ;
- données utilisées (fictives ou autorisées) ;
- étapes exécutées ;
- résultat attendu et résultat observé ;
- statut : réussi, échoué, bloqué ou non testé ;
- anomalie et preuve ;
- décision de correction.

## 7. Critères d'acceptation du pilote

Le pilote ne peut être considéré comme prêt que lorsque :
- les scénarios prioritaires sont réussis ;
- aucune anomalie critique de sécurité ou de perte de données n'est ouverte ;
- les règles de données manquantes et de validation sont respectées ;
- les profils et autorisations ont été vérifiés ;
- les utilisateurs pilotes ont reçu une formation ;
- les données utilisées ont été autorisées ;
- un procès-verbal de validation du périmètre pilote est établi.

Aucun résultat de test ne doit être déclaré réussi sans exécution réelle et preuve.


## Module 9 – Reporting
- Vérifier le filtrage combiné par période, axe, secteur, localité, institution, statut et recherche.
- Vérifier que les compteurs correspondent exactement aux fiches filtrées.
- Vérifier qu'une valeur absente reste affichée comme non renseignée et n'entre pas dans un calcul comme zéro.
- Vérifier l'échappement CSV des guillemets, accents, séparateurs et retours à la ligne.
- Vérifier l'impression PDF et la lisibilité des tableaux multipages.
- Vérifier l'affichage mobile et les états sans résultat.
- Avant mise en production : tester la consolidation depuis la base persistante, les droits d'accès, les statuts de validation, les instantanés et les exports XLSX/PDF natifs.
