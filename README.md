# Mon Premier Projet Node.js & Express

Ce projet est une application web simple permettant de gérer une liste d'utilisateurs via une API REST. Il a été réalisé dans le cadre d'un apprentissage progressif de Node.js, allant d'un serveur HTTP natif à l'utilisation du framework Express.

## 🚀 Fonctionnalités

* **Serveur Web :** Hébergé avec Express.js.
* **API REST :** * `GET /api/users` : Récupérer tous les utilisateurs.
    * `GET /api/users/:id` : Récupérer un utilisateur spécifique par son ID.
    * `POST /api/users` : Ajouter un nouvel utilisateur.
* **Interface Front-end :** Page HTML interactive pour visualiser et ajouter des utilisateurs en temps réel.
* **Gestion de données :** Stockage persistant dans un fichier JSON (`users.json`).
* **Journalisation :** Suivi des requêtes dans le terminal avec Morgan.

## 🛠️ Technologies utilisées

* **Node.js** : Environnement d'exécution JavaScript.
* **Express** : Framework web pour simplifier les routes et le middleware.
* **Dotenv** : Gestion des variables d'environnement (Port, etc.).
* **Morgan** : Logger de requêtes HTTP pour le développement.

## 📦 Installation et Lancement

1.  **Cloner ou télécharger le projet.**
2.  **Ouvrir un terminal** dans le dossier du projet.
3.  **Installer les dépendances** :
    ```bash
    npm install
    ```
4.  **Configurer l'environnement** :
    Vérifiez que vous avez un fichier `.env` à la racine avec :
    ```env
    PORT=3000
    NODE_ENV=development
    ```
5.  **Lancer le serveur** :
    ```bash
    node app.js
    ```
6.  **Accéder à l'application** :
    Ouvrez votre navigateur sur [http://localhost:3000](http://localhost:3000)

## 📂 Structure du Projet

```text
mon-premier-projet-nodejs/
├── node_modules/       # Dépendances installées
├── public/             # Fichiers statiques (Front-end)
│   └── index.html      # Interface utilisateur
├── .env                # Variables de configuration
├── app.js              # Point d'entrée de l'application (Express)
├── users.json          # Base de données factice (JSON)
└── package.json        # Métadonnées et scripts du projet
```
## Demonstation sous forme video



https://github.com/user-attachments/assets/a530596d-06c7-4856-aa4b-bf72895be35f




