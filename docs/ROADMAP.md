# MindWeave · Feuille de route

**Version actuelle · v0.1.0** — La priorité de la v0.2 est de pouvoir récupérer ses notes après une erreur de manipulation ou une modification simultanée.

Les versions indiquent l’ordre prévu, sans calendrier imposé. Les identifiants MW restent stables quand un lot change de place. Seules les cases cochées correspondent à des fonctions livrées. Voir les [preuves](PROGRESS.md), la [recette](TESTING.md) et les [décisions](DECISIONS.md).

**Principes** — Écriture locale sans compte ni abonnement, confidentialité des notes, liens suggérés soumis à validation, réseau 3D libre et interface minimaliste. Conserver la [licence non commerciale](../LICENSE), les [règles de marque](../BRANDING.md) et la [documentation des agents](../AGENTS.md) à chaque version.

## [x] MW-01 · v0.1 Genesis — Carnet local

Édition et aperçu Markdown, favoris, recherche, liens manuels, suggestions par mots communs, graphe 3D interactif et sauvegarde JSON. Le carnet personnel est distinct des 248 notes de démonstration.

**Critère de sortie** — Créer, rouvrir et relier deux notes dans un profil de test.

## [ ] MW-02 · v0.2 Foundation — Restauration et intégrité

- Automatiser les tests de sauvegarde et de restauration JSON. Détecter les identifiants en double et les références absentes avant de remplacer un carnet.
- Créer une sauvegarde locale avant remplacement, proposer une corbeille et conserver un historique des versions de chaque note.
- Détecter les modifications concurrentes depuis deux onglets et proposer de comparer ou de conserver les deux versions.

**Critère de sortie** — Un aller-retour JSON préserve textes, liens et positions. Un import invalide laisse le carnet intact. Une note restaurée retrouve ses relations. Deux modifications concurrentes restent récupérables.

## [ ] MW-03 · v0.3 Workspace — Écriture et organisation

- Relier les notes avec `[[Nom de la note]]`, afficher les liens entrants et sortants, générer un sommaire cliquable à partir des titres.
- Organiser les notes avec des tags, des collections et des archives. Importer et exporter du Markdown, proposer un export ZIP avec les pièces jointes.
- Ajouter progressivement les commandes `/`, les tableaux, les blocs de code, les images, les PDF et les autres pièces jointes.

**Critère de sortie** — Renommer une note conserve les liens dans les deux sens. Le sommaire mène à la bonne section. Restaurer un export sur un profil vierge restitue notes, liens et pièces jointes.

## [ ] MW-04 · v0.4 Synapse — Connexions et recherche sémantique

- Évaluer un modèle local de représentation du texte pour retrouver des idées proches malgré un vocabulaire différent. Comparer ses résultats aux suggestions lexicales actuelles.
- Dans le panneau Synapse, expliquer chaque rapprochement et proposer **Relier les idées**, **Explorer** ou **Ignorer**. Retrouver les notes oubliées, repérer les liens manquants et proposer des regroupements thématiques.
- Permettre à Weave AI de répondre aux questions sur le carnet et de résumer une note ou un ensemble de notes avec leurs sources. Tout traitement distant reste facultatif et soumis à consentement.

**Exemple** — En écrivant sur Ghost Beam, retrouver une ancienne note sur les échanges pair-à-pair, lire le passage pertinent et décider de créer le lien.

**Critère de sortie** — Sur un carnet fictif, retrouver deux notes liées sans mots-clés communs. Un refus persiste après réouverture. Seule une validation crée le lien. Les réponses et résumés citent les notes utilisées. Le mode local ne transmet aucun contenu.

## [ ] MW-06 · v0.5 Universe — Exploration et fluidité

- Animer les connexions acceptées avec Neural Pulse. En Focus 3D, atténuer les notes éloignées pour isoler le voisinage de la sélection. Conserver le mode Focus de rédaction.
- Proposer un parcours de caméra entre idées liées (Journey), des constellations thématiques, une carte d’activité locale facultative et un thème sombre.
- Adapter la qualité au matériel, respecter la réduction des mouvements et mesurer les performances sur des graphes croissants. Envisager WebGL si les mesures justifient de remplacer le rendu Canvas actuel.

**Critère de sortie** — Explorer le même parcours avec et sans animations. Documenter appareil, taille du graphe, fluidité et mémoire. Vérifier que les liens restent lisibles dans les deux thèmes.

## [ ] MW-07 · v0.6 Memory — Évolution du carnet

Construire Memory Timeline à partir de l’historique local. Parcourir le graphe à différentes dates, comparer les relations et distinguer la consultation du passé de la restauration d’une version.

**Critère de sortie** — Sur un scénario daté de création, liaison et suppression, chaque instant restitue les notes et relations attendues. Revenir au présent laisse le carnet inchangé.

## [ ] MW-05 · v0.7 Connect — Synchronisation facultative

Proposer un compte optionnel pour synchroniser plusieurs appareils. Prévoir la reprise hors ligne, la résolution des conflits, la propagation des suppressions et l’isolation des comptes. Le fournisseur reste à choisir.

**Critère de sortie** — Deux appareils retrouvent les mêmes modifications après reconnexion et résolution d’un conflit. Aucun accès entre comptes. Sans compte, l’écriture et la restauration locales fonctionnent toujours.

## [ ] MW-08 · v1.0 MindWeave — Stabilisation

Automatiser les tests de non-régression sur les parcours précédents. Vérifier les migrations depuis la v0.1, l’accessibilité au clavier et au tactile, les performances et la documentation de récupération.

**Critère de sortie** — Importer un carnet v0.1 sur profil vierge, modifier et relier ses notes hors ligne, puis restaurer une sauvegarde sans perte. Publier les résultats et les limites connues dans le journal.

### Piste ultérieure

Étudier les notes vocales et la transcription locale, avec autorisation explicite du microphone et suppression indépendante de l’audio. Cette piste reste sans version cible.
