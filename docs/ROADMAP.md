# MindWeave · Feuille de route

Les cases cochées indiquent les capacités existantes. Les autres sont des lots proposés dans leur ordre de dépendance, sans échéance promise. Voir [les preuves](PROGRESS.md) et [la recette](TESTING.md).

## [x] MW-01 · Carnet local

Édition Markdown, liens manuels, suggestions lexicales, graphe 3D et export JSON.

**Critère de sortie** — Créer, rouvrir et relier deux notes dans un profil de test.

## [ ] MW-02 · Restauration et intégrité

Ajouter des tests de sauvegarde et de restauration JSON, contrôler les références absentes, les doublons et les écritures depuis deux onglets.

**Critère de sortie** — Un aller-retour préserve textes, liens et positions. Un import invalide laisse le carnet initial intact. Une écriture concurrente ne doit pas écraser silencieusement une modification.

## [ ] MW-03 · Écriture et organisation

Prévoir liens doubles crochets, références entrantes, tags, collections, archives, corbeille et import/export Markdown.

**Critère de sortie** — Un renommage préserve les liens. Restaurer une note supprimée restitue ses relations.

## [ ] MW-04 · Intelligence hybride

Étudier les embeddings locaux, recherche sémantique, explications et Weave avec résumés sourcés. Toute IA distante reste facultative.

**Critère de sortie** — Une suggestion peut être refusée durablement. Les réponses renvoient aux notes utilisées. Le mode local ne transmet aucun contenu.

## [ ] MW-05 · Synchronisation facultative

Définir compte optionnel, conflits, reprise hors ligne, suppression et séparation des utilisateurs.

**Critère de sortie** — Deux appareils retrouvent les mêmes modifications après reconnexion, y compris après conflit. Aucun accès entre comptes.

## [ ] MW-06 · Exploration et fluidité

Prévoir Memory Timeline, Journey, animations et mesure sur graphes de tailles croissantes.

**Critère de sortie** — Une capture temporelle reproduit les relations de la date choisie. Mesurer fluidité et mémoire sur appareil identifié, avec mode mouvement réduit.
