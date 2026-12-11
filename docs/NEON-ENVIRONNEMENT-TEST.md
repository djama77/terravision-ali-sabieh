# TERRAVISION – Environnement de test Neon (PostgreSQL)

**Statut : projet Neon créé par le propriétaire du compte Diaspora (déclaration utilisateur du 11 décembre 2026) ; accès au tableau de bord non vérifié indépendamment. Aucune base n'a été modifiée et aucune migration n'a été exécutée.**

## 1. Objectif et périmètre

Mettre en place un environnement PostgreSQL indépendant pour tester progressivement le modèle de données de TERRAVISION – Ali-Sabieh.

- Fournisseur cible : Neon, plan Free uniquement.
- Usage : développement et tests, jamais production.
- Données : uniquement données fictives ou anonymisées et explicitement autorisées.
- Projet Supabase existant : inchangé.
- Application en ligne : non connectée à Neon à ce stade.
- Aucun moyen de paiement, passage à un plan payant ou dépassement volontaire autorisé.

## 2. Quotas gratuits à surveiller

La documentation officielle consultée annonce un plan Free à 0 USD/mois, avec notamment 100 projets, 10 branches par projet, 100 CU-heures de calcul par projet et par mois, et 5 Go de transfert sortant par projet et par mois. La limite de stockage a évolué : une annonce Neon du 2 octobre 2026 indique 1 Go par projet, tandis que certaines pages de documentation consultées affichent encore 0,5 Go. **Vérifier le quota réellement affiché dans le tableau de bord au moment de créer le projet.**

Le calcul peut être mis en veille après une période d'inactivité. Si un quota est atteint, le service peut refuser de nouvelles opérations ou suspendre le calcul ; ne pas passer à un plan payant pour contourner cette limite.

Références :
- https://neon.com/pricing
- https://neon.com/docs/introduction/plans
- https://neon.com/blog/neon-free-plan-1-gb-per-project

## 3. État de création du projet de test

Le propriétaire indique avoir créé le projet depuis son compte Neon Diaspora. Cette déclaration est enregistrée, mais le tableau de bord n'est pas accessible depuis cette vérification ; le nom exact, le plan, la région et les quotas restent donc à confirmer visuellement.

Contrôles à effectuer dans https://console.neon.tech/ :
1. Ouvrir le projet créé depuis le compte Diaspora.
2. Vérifier le nom du projet et le plan **Free**, avec un coût affiché de **0 USD/mois**.
3. Vérifier qu'aucun moyen de paiement ni upgrade n'est demandé.
4. Vérifier la branche et la base PostgreSQL à utiliser pour le test.
5. Vérifier la région proposée et les quotas affichés.
6. Copier la chaîne de connexion PostgreSQL uniquement dans le fichier local `.env.local`, jamais dans Git, un ticket, le code client ou un fichier partagé.

**Arrêt obligatoire si le tableau de bord demande un moyen de paiement, un upgrade ou affiche un coût non nul : ne pas confirmer et revenir demander validation.**

## 4. Configuration locale des secrets

Après création manuelle et vérification du plan gratuit, ajouter la chaîne de connexion dans un fichier local non versionné :

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
```

- Ajouter `.env.local` au `.gitignore`.
- Ne jamais utiliser `NEXT_PUBLIC_DATABASE_URL`.
- Ne jamais exposer le mot de passe ou la chaîne complète au navigateur.
- Pour les déploiements, utiliser exclusivement le gestionnaire de variables d'environnement privé de l'hébergeur, après validation explicite.
- Ne pas coller le secret dans une conversation ou dans une issue GitHub.

## 5. Compatibilité du schéma existant

Le fichier `supabase/migrations/001_initial_schema.sql` est une base de conception PostgreSQL, mais **il ne doit pas être exécuté tel quel sur Neon**.

Constat de revue :
- Le schéma référence `auth.users(id)`, qui dépend du schéma d'authentification Supabase et n'existe pas dans une base Neon PostgreSQL standard.
- Les tables activent des politiques RLS sans définir de politiques applicatives complètes.
- Les interfaces Next.js du prototype utilisent actuellement un état local temporaire ; elles ne sont pas connectées à une base persistante.
- Le dépôt ne contient pas encore de couche d'accès PostgreSQL ni de gestion de session/autorisation adaptée à Neon.

Une première migration dédiée au test a été préparée dans `neon/migrations/001_initial_schema.sql`. Elle remplace la dépendance `auth.users` par un identifiant local de profil et un champ `auth_subject` réservé à un futur fournisseur d'identité. Elle conserve l'activation RLS sans créer de politiques permissives. **Elle n'a pas été exécutée ni testée sur un serveur Neon.**

Avant toute exécution SQL, relire cette migration dédiée à Neon :
1. conserver les noms et règles métier des entités ;
2. définir un modèle d'identité indépendant du schéma Supabase (ou choisir explicitement un fournisseur d'authentification compatible) ;
3. définir les rôles et les règles d'accès avant toute exposition des données ;
4. examiner chaque contrainte, index, trigger et relation ;
5. appliquer d'abord le schéma sur la base de test vide ;
6. vérifier les tables, contraintes et requêtes avec des données fictives.

Ne pas supprimer ni remplacer la migration Supabase d'origine : elle reste une référence historique du prototype.

## 6. Architecture de test proposée

- Interface : Next.js 14 / React / TypeScript (version actuelle du dépôt).
- Base : Neon PostgreSQL.
- Accès base : serveur Next.js uniquement, via une bibliothèque PostgreSQL compatible Node.js, à choisir et verrouiller dans le fichier de dépendances après validation.
- Authentification : non configurée dans cette première étape ; aucune route métier ne doit être ouverte aux utilisateurs réels.
- Fichiers justificatifs : hors périmètre de cette première connexion.
- Données : jeu d'essai fictif, isolé et réinitialisable.

## 7. Ordre de réalisation et critères de validation

| Étape | Action | Critère de validation |
|---|---|---|
| 1 | Création manuelle du projet Neon Free | Tableau de bord confirmant Free et 0 USD |
| 2 | Configuration locale du secret | Secret absent de Git et du navigateur |
| 3 | Adaptation du schéma | Migration Neon relue et approuvée |
| 4 | Création des tables de test | Tables et contraintes vérifiées |
| 5 | Test de connexion serveur | Requête SQL simple réussie depuis le serveur |
| 6 | Tests métier | CRUD sur données fictives, sans données réelles |
| 7 | Revue sécurité et coûts | Accès contrôlés, quotas sous les limites, aucun upgrade |

## 8. Hors périmètre et autorisations requises

Cette préparation ne :
- ne vérifie pas directement le tableau de bord Neon ni les paramètres du projet créé par le propriétaire ;
- ne déclenche aucun paiement ;
- ne modifie aucun projet Supabase ;
- ne modifie aucune base existante ;
- ne déploie pas de changement sur Vercel ;
- ne connecte pas les modules métier à une base ;
- n'importe aucune donnée institutionnelle réelle.

Toute migration SQL, connexion d'application, activation d'authentification, import de données ou déploiement fera l'objet d'une étape distincte et d'une validation explicite.

## 9. Liens utiles

- Console Neon : https://console.neon.tech/
- Tarifs : https://neon.com/pricing
- Documentation des plans : https://neon.com/docs/introduction/plans
- Connexions PostgreSQL : https://neon.com/docs/connect/connect-from-any-app
