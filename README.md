# Todo App

Une application TODO simple et moderne construite avec Node.js, Express et conçue pour GitLab CI/CD.

## Fonctionnalités

- ✅ Ajouter des tâches
- ✅ Supprimer des tâches
- ✅ Marquer les tâches comme complétées
- ✅ Interface utilisateur responsive
- ✅ API REST complète
- ✅ Tests unitaires avec Jest et Supertest
- ✅ Pipeline GitLab CI/CD automatisé
- ✅ Containerisation avec Docker

## Architecture du Projet

```
todo-app/
├── app.js              # Serveur Express et routes API
├── tasks.js            # Logique métier
├── tasks.test.js       # Tests unitaires
├── Dockerfile          # Configuration Docker
├── .gitlab-ci.yml      # Pipeline CI/CD
├── package.json        # Dépendances Node.js
├── public/
│   └── index.html      # Interface utilisateur
└── README.md           # Ce fichier
```

## Installation Locale

### Prérequis

- Node.js 18+
- npm ou yarn

### Étapes

1. **Créer et accéder au dossier du projet**

```bash
cd ~/Desktop
mkdir todo-app
cd todo-app
```

2. **Initialiser le projet Git**

```bash
git init
git add .
git commit -m "Initial commit"
```

3. **Installer les dépendances**

```bash
npm install
```

4. **Lancer l'application**

```bash
npm start
```

L'application sera disponible sur `http://localhost:3000`

## Commandes Disponibles

```bash
# Démarrer l'application en mode développement
npm start

# Exécuter les tests
npm test

# Exécuter les tests avec couverture
npm test -- --coverage
```

## API REST

### Endpoints

#### GET /api/tasks
Récupère la liste de toutes les tâches.

**Réponse:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "Ma tâche",
    "completed": false,
    "createdAt": "2026-02-11T10:00:00.000Z"
  }
]
```

#### POST /api/tasks
Crée une nouvelle tâche.

**Body:**
```json
{
  "title": "Nouvelle tâche"
}
```

**Réponse:** `201 Created`
```json
{
  "id": 2,
  "title": "Nouvelle tâche",
  "completed": false,
  "createdAt": "2026-02-11T10:05:00.000Z"
}
```

#### PATCH /api/tasks/:id
Marque une tâche comme complétée.

**Réponse:** `200 OK`
```json
{
  "id": 1,
  "title": "Ma tâche",
  "completed": true,
  "completedAt": "2026-02-11T10:10:00.000Z"
}
```

#### DELETE /api/tasks/:id
Supprime une tâche.

**Réponse:** `204 No Content`

## Tests

Le projet inclut 7 tests unitaires couvrant :

1. ✅ Ajouter une tâche
2. ✅ Validation de titre vide
3. ✅ Supprimer une tâche
4. ✅ Marquer une tâche comme complétée
5. ✅ Lister les tâches avec état
6. ✅ Erreur lors de la suppression d'une tâche inexistante
7. ✅ Vérification de santé (health check)

Exécuter les tests :
```bash
npm test
```

## Docker

### Build

```bash
docker build -t todo-app:latest .
```

### Run

```bash
docker run -p 3000:3000 todo-app:latest
```

### Docker Compose (optionnel)

```yaml
version: '3.8'
services:
  todo-app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - PORT=3000
```

## GitLab CI/CD

Le pipeline CI/CD est automatiquement déclenché à chaque push.

### Stages du Pipeline

1. **Build** - Installation des dépendances
2. **Test** - Tests unitaires et linting
3. **Security** - Scan de sécurité et audit npm
4. **Package** - Build Docker (branches main/develop)
5. **Deploy** - Déploiement sur staging/production

### Configuration GitLab

Pour utiliser le pipeline sur GitLab :

1. Créer un compte GitLab
2. Créer un nouveau projet
3. Cloner ce projet dans votre dépôt GitLab
4. Le pipeline démarre automatiquement avec `.gitlab-ci.yml`

```bash
# Ajouter le remote GitLab
git remote add origin https://gitlab.com/YOUR-USERNAME/todo-app.git
git push -u origin main
```

## Structure des Fichiers

- **app.js** - Serveur Express avec routes API
- **tasks.js** - Gestion des tâches (CRUD)
- **tasks.test.js** - Tests unitaires et d'intégration
- **public/index.html** - Interface web responsive
- **Dockerfile** - Image Docker multi-stage
- **.gitlab-ci.yml** - Pipeline CI/CD complet
- **package.json** - Dépendances et scripts

## Technologies Utilisées

- **Runtime:** Node.js 18
- **Framework:** Express.js
- **Testing:** Jest, Supertest
- **Containerisation:** Docker
- **CI/CD:** GitLab CI/CD
- **Frontend:** HTML5, CSS3, JavaScript Vanilla

## Sécurité

- Validation des entrées
- Utilisateur non-root dans Docker
- Health checks
- Audit npm des dépendances
- Scans SAST (Static Application Security Testing)

## Licence

ISC

## Support

Pour toute question ou problème, consultez la documentation du projet ou créez une issue sur GitLab.
