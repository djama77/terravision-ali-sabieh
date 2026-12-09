# Gouvernance des données et organisation opérationnelle

## 1. Finalité

Définir des règles minimales pour que les informations intégrées à TERRAVISION soient traçables, comparables, actualisées et utilisées avec discernement. Le dispositif proposé doit être validé par les institutions concernées avant tout usage opérationnel.

## 2. Principes

- **Responsabilité à la source :** chaque institution reste responsable des données qu'elle produit ou transmet.
- **Traçabilité :** toute information de suivi est associée à une source, une date de référence et un contributeur habilité.
- **Validation :** les données soumises ne deviennent pas validées sans contrôle explicite.
- **Proportionnalité :** ne collecter que les informations utiles au pilotage.
- **Confidentialité :** limiter l'accès selon le besoin professionnel.
- **Réversibilité :** permettre l'export des données autorisées et leur archivage.
- **Non-substitution :** le système ne remplace ni les systèmes sectoriels ni les compétences réglementaires.

## 3. Acteurs fonctionnels proposés

| Profil | Responsabilité dans l'outil | Limite |
|---|---|---|
| Administrateur technique | Comptes, paramètres, sauvegardes et sécurité | Ne valide pas automatiquement les données métier |
| Coordinateur régional | Suit la complétude du portefeuille et prépare les synthèses | N'altère pas les données sources sans justification |
| Correspondant institutionnel | Transmet et actualise les informations de son institution | N'accède qu'au périmètre autorisé |
| Responsable de projet | Met à jour activités, avancement, risques et pièces | Ne valide pas ses propres déclarations si séparation requise |
| Validateur désigné | Contrôle cohérence, pièces et période de référence | Valide uniquement dans son mandat |
| Lecteur autorisé | Consulte les données autorisées et rapports | Pas de modification |

Les désignations réelles, les délégations et les circuits de validation doivent être convenus entre institutions.

## 4. Cycle de vie d'une donnée

1. **Préparation :** identification du projet, de la période, de la source et du responsable.
2. **Saisie :** enregistrement de la valeur ou de l'état d'avancement.
3. **Soumission :** transmission au validateur avec les justificatifs disponibles.
4. **Contrôle :** vérification de la cohérence, de la période, de l'unité et de la source.
5. **Validation ou retour :** acceptation, demande de correction ou rejet motivé.
6. **Publication interne :** intégration dans les tableaux de bord selon les droits.
7. **Correction :** conservation de l'historique et du motif de modification.

## 5. Statuts normalisés

- draft : brouillon non soumis ;
- submitted : transmis pour contrôle ;
- validated : contrôlé et validé ;
- returned : retourné pour correction ;
- rejected : rejeté avec motif ;
- archived : archivé, non modifiable dans le flux courant.

Les données manquantes doivent être représentées comme « Non renseigné », « Non disponible » ou « Non applicable », avec justification lorsque nécessaire. Elles ne doivent jamais être assimilées à zéro.

## 6. Fréquences de mise à jour proposées

| Information | Fréquence indicative | Responsable source |
|---|---|---|
| Fiche administrative du projet | À l'ouverture et à chaque changement | Institution porteuse |
| Plan d'activités | À la programmation et lors des révisions | Responsable de projet |
| Avancement physique | Mensuelle ou trimestrielle selon projet | Responsable de projet |
| Situation financière | Mensuelle ou trimestrielle selon disponibilité | Service financier compétent |
| Indicateurs de résultat | Selon la fiche de définition | Institution productrice |
| Risques et contraintes | À chaque évolution significative | Responsable de projet |
| Décisions et actions de coordination | Après chaque réunion | Secrétariat désigné |

Ces fréquences sont des propositions à ajuster aux pratiques sectorielles et aux calendriers de reporting.

## 7. Contrôles de qualité

- identifiant de projet unique ;
- cohérence des dates (début, fin, période de suivi) ;
- cohérence des montants et de la devise ;
- unité et définition de chaque indicateur ;
- source et pièce justificative référencées ;
- détection des doublons ;
- justification des modifications importantes ;
- contrôle des valeurs extrêmes et des variations inhabituelles ;
- distinction entre zéro réel, donnée inconnue et donnée non applicable.

## 8. Sécurité et protection

- comptes individuels, aucun compte partagé ;
- droits minimaux nécessaires ;
- authentification renforcée pour les profils sensibles si disponible ;
- journalisation des connexions et modifications ;
- sauvegardes régulières et tests de restauration ;
- chiffrement en transit et protection des secrets ;
- contrôle des fichiers déposés ;
- durée de conservation et règles d'archivage définies ;
- aucune donnée personnelle sensible dans les tableaux de bord publics.

## 9. Réunions et redevabilité

Chaque réunion de coordination enregistrée doit comporter : date, participants, objet, décisions, responsable de chaque action, échéance et état d'exécution. Un compte rendu ne vaut pas validation d'une donnée technique ou financière.

## 10. Règle de publication

Un tableau de bord doit afficher clairement :
- la date de dernière actualisation ;
- le périmètre couvert ;
- le nombre de projets inclus ;
- la proportion de données validées ;
- les valeurs manquantes ou partielles ;
- la devise et la période de référence ;
- les avertissements sur les données provisoires.

Les exports externes doivent être autorisés et porter une date de génération ainsi qu'une mention sur le statut des données.
