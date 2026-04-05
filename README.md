# TP React — Consommer une API

Projet pédagogique pour apprendre à récupérer et afficher des données depuis une API REST avec React.

<img width="1137" height="751" alt="image" src="https://github.com/user-attachments/assets/d0859ab2-1ed3-4c30-879d-9425a55dfd4a" />

---

## Objectifs

- Comprendre la différence entre `fetch()` et `axios`
- Charger des données depuis une API externe
- Afficher des listes dynamiques dans React
- Gérer les états de chargement et d'erreur
- Structurer proprement ses composants

---

## Technologies utilisées

- React 18
- Axios
- JSONPlaceholder (API de test)

---

## Structure du projet

```
src/
├── App.js           # Composant racine
├── App.css          # Styles globaux
├── FetchPosts.js    # Récupération d'articles via fetch()
├── AxiosUsers.js    # Récupération d'utilisateurs via Axios
└── index.js         # Point d'entrée
```

---

## Installation

```bash
npx create-react-app mon-api-react
cd mon-api-react
npm install axios
npm start
```

L'application démarre sur **http://localhost:3000**

---

## Fonctionnalités

| Composant | Méthode | Endpoint | Données affichées |
|---|---|---|---|
| `FetchPosts` | `fetch()` | `/posts` | Titre des articles |
| `AxiosUsers` | `axios` | `/users` | Nom + email des utilisateurs |

---

## API utilisée

[JSONPlaceholder](https://jsonplaceholder.typicode.com) — API REST gratuite pour les tests et le prototypage.

---

## Concepts React abordés

- `useState` — gestion des états locaux
- `useEffect` — effets de bord et cycle de vie
- Rendu conditionnel — affichage selon l'état (chargement / erreur / données)
- `.map()` — rendu de listes avec une `key` unique

---

## Exercices bonus

1. Afficher 10 articles au lieu de 8 dans `FetchPosts`
2. Ajouter la ville (`address.city`) de chaque utilisateur dans `AxiosUsers`
3. Ajouter un bouton "Recharger" qui relance la requête sans rafraîchir la page

