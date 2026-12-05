# FloraDesk

**FloraDesk** est une application web de gestion d'inventaire pour une pépinière. Elle permet de gérer facilement les plantes, suivre les quantités en stock et consulter les statistiques à travers un tableau de bord simple et intuitif.

## Fonctionnalités

### Gestion des plantes

- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante.
- Afficher les plantes sous forme de cartes.
- Gérer les informations : nom, nom scientifique, catégorie, exposition, arrosage, quantité, prix et image.

### Tableau de bord

- Nombre total de références en stock.
- Quantité totale des plantes.
- Valeur totale du stock.
- Indicateurs pour suivre l'état de l'inventaire.

### Recherche et filtres

- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les plantes par ordre alphabétique.
- check-box pour affiche les plante critique.

### Météo

- Consulter les informations météorologiques.
- Rechercher la météo par ville.
- Actualiser les données météorologiques.

### Stockage des données

- Chargement initial des plantes depuis un fichier JSON.
- Utilisation de `localStorage` pour conserver les modifications localement.

### Interface utilisateur

- Design responsive adapté aux différents écrans.
- Interface simple et intuitive.
- Gestion des états Loading, Error et Empty.

## Technologies utilisées

- HTML5
- CSS3
- Tailwind CSS v4
- JavaScript (Vanilla JS)
- LocalStorage
- Fetch API
- Open-Meteo API
- Git & GitHub

## Structure du projet

```text
FloraDesk/
│
├── assets/
│   ├── css/
│   │   ├── input.css
│   │   ├── output.css
│   │   └── style.css
│   └── images/
│
├── data/
│   └── plants.json
│
├── js/
│   ├── main.js
│   ├── plants.js
│   ├── render.js
│   ├── form.js
│   ├── filters.js
│   ├── weather.js
│   └── storage.js
│
├── index.html
├── package.json
└── README.md
```

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/abdekarimgh-rgb/FloraDesk.git
```

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Compiler Tailwind CSS en mode développement

```
npx @tailwindcss/cli -i ./assets/css/input.css -o ./assets/css/output.css --watch
```
Cette commande permet de compiler les classes Tailwind CSS et de surveiller automatiquement les modifications.

### 4. Ouvrir le projet

Lancer `index.html` avec **Live Server** dans VS Code.

## utilisée

- [Open-Meteo](https://open-meteo.com/) — API météorologique pour récupérer les données météo.

## Captures d'écran

![Page d'accueil pc](./assets/image/inteface-pc-plantes.png)
![Page d'accueil tablet](./assets/image/inteface-tablet.png)
![Page d'accueil mobile](./assets/image/inteface-mobile.png)
![formulaire](./assets/image/inteface-pc-form.png)

## Auteur

**Abdelkarim Ghandour**
