# Feuille de route – TERRAVISION Ali-Sabieh

Cette feuille de route relie la démarche du mémoire de Gestion de Projet à la construction progressive du prototype numérique. Les durées sont indicatives et devront être ajustées selon les ressources, les validations et la disponibilité des données.

## Phase 1 – Diagnostic et cadrage (2 semaines)

- Identifier les institutions, acteurs et sources de données pertinentes.
- Examiner les documents de planification, projets et rapports disponibles.
- Décrire les circuits de collecte, transmission, validation et restitution.
- Recueillir les besoins par entretiens et, si nécessaire, questionnaire.
- Définir le périmètre pilote et les contraintes.
- Produire une cartographie des acteurs et des processus.

**Livrables :** note de cadrage, diagnostic, cartographie des acteurs et besoins priorisés.

## Phase 2 – Conception fonctionnelle et technique (2 semaines)

- Valider les processus cibles sans présumer que les dispositifs existants sont absents ou défaillants.
- Définir les rôles et responsabilités.
- Valider le dictionnaire des données et les règles de qualité.
- Concevoir les maquettes, le modèle de données et les workflows.
- Définir les indicateurs, sources et fréquences de mise à jour.
- Préparer les règles de sécurité, de sauvegarde et de validation.

**Livrables :** cahier des charges validé, modèle de données, maquettes, matrice des rôles et règles de gouvernance.

## Phase 3 – Développement du prototype (4 semaines)

Ordre de priorité :
1. Référentiels des institutions, secteurs et localités.
2. Registre régional des projets.
3. Planification des activités et jalons.
4. Suivi physique et financier historisé.
5. Indicateurs et observations de suivi-évaluation.
6. Gestion des risques et actions de coordination.
7. Tableau de bord régional.
8. Cartographie et rapports.

**Livrables :** version fonctionnelle de test et documentation technique.

## Phase 4 – Tests et intégration pilote (2 semaines)

- Exécuter le plan de tests fonctionnels.
- Contrôler les règles de qualité et la gestion des données manquantes.
- Tester les rôles, les permissions et la séparation saisie/validation.
- Importer uniquement des données pilotes autorisées.
- Corriger les anomalies et consigner les preuves.

**Livrables :** rapport de tests, registre des anomalies et jeu de données pilote documenté.

## Phase 5 – Formation et ajustements (1 semaine)

- Former les utilisateurs pilotes.
- Tester les procédures de mise à jour et de validation.
- Recueillir les retours.
- Ajuster les guides et l'interface.

**Livrables :** guide utilisateur, supports de formation et compte rendu des ajustements.

## Phase 6 – Décision de lancement pilote (1 semaine)

- Vérifier les conditions de sécurité et de fonctionnement.
- Faire valider le périmètre et les responsabilités par les autorités compétentes.
- Établir un procès-verbal de recette.
- Décider du lancement, du report ou des corrections complémentaires.

**Livrables :** dossier de recette et décision formelle sur le pilote.

## Dépendances critiques

- Disponibilité des documents et référentiels officiels.
- Désignation des interlocuteurs et validateurs par les institutions.
- Autorisation d'utiliser les données.
- Configuration de l'hébergement, de l'authentification et des politiques RLS.
- Ressources pour la maintenance et la continuité de service.

## Critères de passage entre phases

Une phase ne passe à la suivante que lorsque ses livrables sont documentés et revus. Les données de démonstration ne peuvent pas être utilisées pour conclure à une performance réelle du dispositif.

## Priorités techniques du dépôt

1. Remplacer progressivement les données statiques par une couche de données typée.
2. Construire le registre avec création, consultation, modification et archivage contrôlés.
3. Ajouter les modules de planification et de suivi.
4. Configurer Supabase après revue du schéma et des politiques de sécurité.
5. Ajouter cartographie et exports.
6. Automatiser les tests et préparer le déploiement.
