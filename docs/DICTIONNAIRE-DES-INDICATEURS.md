# Dictionnaire initial des indicateurs de pilotage

## 1. Objet

Ce dictionnaire propose les indicateurs de fonctionnement de TERRAVISION et les indicateurs de suivi des projets. Il ne fixe aucune valeur de référence ni cible réelle. Celles-ci devront être établies après diagnostic et validation des sources.

## 2. Règles de lecture

- **Indicateurs de fonctionnement :** mesurent la qualité et l'utilisation du dispositif.
- **Indicateurs de portefeuille :** décrivent les projets enregistrés.
- **Indicateurs de réalisation :** suivent les produits et activités des projets.
- **Indicateurs de résultat :** mesurent les changements auxquels les projets contribuent.

Un taux ne doit être calculé que si son numérateur et son dénominateur sont disponibles et comparables. Si le dénominateur est nul ou inconnu, afficher « Non calculable » et non zéro.

## 3. Indicateurs de fonctionnement de TERRAVISION

| Code | Indicateur | Définition / calcul | Fréquence | Source |
|---|---|---|---|---|
| SYS-01 | Complétude des fiches projets | Fiches comportant tous les champs obligatoires / fiches actives × 100 | Mensuelle | Registre |
| SYS-02 | Couverture des sources | Fiches disposant d'une source documentée / fiches actives × 100 | Mensuelle | Registre |
| SYS-03 | Part des données validées | Enregistrements validés / enregistrements soumis ou validés × 100 | Mensuelle | Workflow |
| SYS-04 | Actualisation dans les délais | Mises à jour reçues dans le délai / mises à jour attendues × 100 | Trimestrielle | Historique |
| SYS-05 | Délai moyen de validation | Moyenne des jours entre soumission et décision | Mensuelle | Workflow |
| SYS-06 | Couverture du suivi physique | Projets avec suivi physique sur la période / projets devant être suivis × 100 | Trimestrielle | Suivis physiques |
| SYS-07 | Couverture du suivi financier | Projets avec donnée financière datée / projets devant être suivis × 100 | Trimestrielle | Suivis financiers |
| SYS-08 | Rapports produits dans les délais | Rapports produits à temps / rapports prévus × 100 | Semestrielle | Registre des rapports |

## 4. Indicateurs de portefeuille

| Code | Indicateur | Définition | Désagrégations possibles |
|---|---|---|---|
| POR-01 | Nombre de projets enregistrés | Nombre de projets distincts dans le périmètre | Secteur, institution, localité, statut |
| POR-02 | Répartition sectorielle | Nombre et part des projets par secteur | Secteur |
| POR-03 | Répartition territoriale | Nombre de projets par localité d'intervention | Localité |
| POR-04 | Budget prévisionnel | Somme des budgets dont les montants sont renseignés et validés | Secteur, institution, année |
| POR-05 | Financement sécurisé | Somme des financements sécurisés documentés | Source de financement, secteur |
| POR-06 | Taux d'exécution financière | Dépenses validées / budget de référence validé × 100 | Projet, secteur, période |
| POR-07 | Taux d'avancement physique | Selon méthode de pondération validée et documentée | Projet, activité, période |
| POR-08 | Projets en retard | Projets dont un jalon ou une échéance est dépassé sans clôture | Secteur, institution, localité |

Les agrégats financiers doivent préciser la devise, la période et le type de montant. Ne pas additionner des devises différentes sans conversion documentée.

## 5. Indicateurs de réalisation et de résultat des projets

Chaque projet définit ses propres indicateurs en fonction de son cadre logique et de ses documents de référence. Exemples de champs à renseigner :

| Champ | Description |
|---|---|
| Code et intitulé | Identifiant stable et nom compréhensible |
| Niveau | Intrant, activité, produit, effet ou impact |
| Définition | Ce qui est mesuré et ce qui est exclu |
| Unité | Nombre, %, km, m³, FDJ, personnes, etc. |
| Référence | Valeur initiale et date de référence |
| Cible | Valeur attendue et échéance |
| Observation | Valeur constatée et période |
| Désagrégation | Sexe, âge, localité ou autre si pertinent et autorisé |
| Méthode | Calcul, enquête, comptage ou mesure administrative |
| Source | Document, système ou service producteur |
| Fréquence | Mensuelle, trimestrielle, semestrielle ou annuelle |
| Responsable | Institution chargée de produire la donnée |
| Validation | Statut, validateur et date |

## 6. Règles de calcul essentielles

### Taux d'exécution financière
Dépenses cumulées validées / budget de référence validé × 100.

Le budget de référence doit être clairement identifié (initial ou révisé). Le taux ne doit pas être calculé si le budget de référence est nul, absent ou non validé.

### Taux d'avancement physique
Il doit être calculé à partir d'une méthode définie au niveau du projet : quantité réalisée / quantité totale prévue, ou pondération des activités/jalons. Ne pas faire une moyenne simple de pourcentages d'activités lorsque leurs poids sont différents.

### Taux de complétude
Nombre de champs obligatoires renseignés et valides / nombre total de champs obligatoires applicables × 100.

Les champs non applicables doivent être explicitement identifiés et justifiés.

## 7. Métadonnées obligatoires des tableaux de bord

Chaque indicateur affiché doit, autant que possible, présenter :
- la période de référence ;
- la date de dernière mise à jour ;
- la source ;
- le statut de validation ;
- le périmètre et les désagrégations ;
- les valeurs manquantes ;
- la méthode de calcul.

## 8. Gouvernance des cibles

Les valeurs de référence, cibles et seuils d'alerte ne sont pas préremplis. Ils seront définis à partir du diagnostic, des documents de programmation et des décisions des institutions compétentes.
