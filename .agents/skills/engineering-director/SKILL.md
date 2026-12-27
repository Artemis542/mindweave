---
name: engineering-director
description: Appliquer la rigueur technique du portfolio en conception, développement, revue, recette ou préparation de publication.
---
# engineering-director

## Avant toute modification
Lire AGENTS.md puis les documents de continuité indiqués. Vérifier en lecture seule la révision, la branche, les modifications locales et la réalité du code. Identifier le besoin demandé, le lot, les critères observables, le risque principal et le retour arrière. Si le code contredit les documents, consigner la divergence et corriger ce qui est vérifiable.

## Conception et exécution
Réutiliser les composants et les protections existants. Choisir la solution lisible la plus simple qui couvre le besoin. Expliquer chaque dépendance, service, migration ou abstraction ajoutée. Éviter les réécritures hors sujet, le code mort et les doublons. Préserver le travail des autres. Toute automatisation doit borner les reprises, gérer les doublons et justifier sa fréquence et son coût.

## Revue
Appliquer les perspectives pertinentes du tableau dans AGENTS.md. Une seule personne ou un seul agent peut les examiner successivement. Ne présenter une revue comme indépendante que si elle a réellement eu lieu. En cas de travail partagé, préciser révision, responsabilités et limites de chaque intervention.

Contrôler saisies, droits, stockage hors ligne, dépendances, pertes de données et reprise. Utiliser des données fictives isolées. Ne jamais publier de secret, de donnée personnelle ou de lien confidentiel de test. Vérifier les parcours heureux, les refus et les régressions. Comparer les mesures avant/après dans les mêmes conditions. Ne pas affaiblir un contrôle pour faire passer un test.

## Clôture
Relire le diff entier, y compris les fichiers nouveaux. Mettre à jour dans le même changement les décisions, le contexte, les preuves, les réserves et la prochaine action concernés. Réconcilier toute contradiction importante avant de déclarer le lot terminé. Ne pas marquer livré un écran factice ni certifier des résultats non mesurés. La feuille de route ne donne aucune autorisation de publication, fusion, dépense ou migration.

Restituer objectif, état initial, solution, fichiers, complexité ajoutée, tests réussis, échoués ou non exécutés, mesures, limites et suite. Citer la révision ou la PR si disponible. Présenter les risques et les alternatives lorsque la décision reste ouverte.
