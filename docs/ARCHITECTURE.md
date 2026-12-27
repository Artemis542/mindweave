# MindWeave · Architecture actuelle

- [src/data.ts](../src/data.ts) — modèle Note, positions, liens, suggestions et carnets Dexie.
- [src/main.tsx](../src/main.tsx) — modes, recherche, persistance, sauvegarde et restauration JSON.
- [src/Graph.tsx](../src/Graph.tsx) — coordonnées 3D, quaternions Three.js et projection Canvas 2D.

Le navigateur écrit le carnet dans IndexedDB pour une origine donnée. Le build Vite produit un fichier HTML. La démo hébergée est une copie distincte du dépôt, sans déploiement automatique.
