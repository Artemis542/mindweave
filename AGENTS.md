# MindWeave · Point d’entrée des agents

Commencer en lecture seule. Consulter le [skill de direction technique](.agents/skills/engineering-director/SKILL.md) pour toute tâche. Si le client ne détecte pas les skills, ouvrir directement leurs fichiers Markdown. Les règles du dépôt s’appliquent aussi aux tâches de documentation.

1. [Passation](docs/HANDOFF.md) et [contexte](docs/PROJECT_CONTEXT.md) pour identifier la prochaine action et les limites.
2. [Feuille de route](docs/ROADMAP.md) et [décisions](docs/DECISIONS.md) pour distinguer le périmètre validé des propositions.
3. [Architecture](docs/ARCHITECTURE.md), [sécurité](docs/SECURITY.md), [recette](docs/TESTING.md) et [journal](docs/PROGRESS.md) avant de modifier les fichiers.

Dans un dépôt Git, relever `git status -sb` et `git log -1 --oneline`. Dans un dossier de cadrage sans Git, inventorier les fichiers présents. Conserver les changements non liés. Une idée planifiée ne vaut pas ordre de développement.

## Compétences à consulter selon le risque

| Skill | Quand le lire |
|---|---|
| [frontend-engineer](.agents/skills/frontend-engineer/SKILL.md) | interface, navigation, accessibilité et rendu 3D |
| [backend-engineer](.agents/skills/backend-engineer/SKILL.md) | API, stockage local, synchronisation et migrations |
| [security-engineer](.agents/skills/security-engineer/SKILL.md) | confidentialité, permissions, dépendances et frontières de confiance |
| [qa-engineer](.agents/skills/qa-engineer/SKILL.md) | critères de recette, tests et non-régression |
| [performance-engineer](.agents/skills/performance-engineer/SKILL.md) | latence, ressources, fluidité et coûts |
| [devops-engineer](.agents/skills/devops-engineer/SKILL.md) | construction, déploiement, configuration et reprise |

## Passation obligatoire
Actualiser les documents touchés dans le même changement. Dans PROGRESS, ajouter le résultat et ses preuves. Dans HANDOFF, remplacer les consignes périmées par l’état courant, la prochaine action et les réserves. Dans ROADMAP, ne cocher un lot que si ses critères sont démontrés. Exécuter `python3 scripts/check_docs.py` pour vérifier la structure. Ce contrôle ne valide pas les fonctionnalités.
