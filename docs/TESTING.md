# MindWeave · Recette

Node 22.12+, Python 3.10+, Playwright et Chromium. Installer avec npm ci, vérifier les types avec npm test, construire avec npm run build puis intégrer les notices avec python3 notices.py.

Lancer `python3 -m http.server 4173 --bind 127.0.0.1 -d dist` puis `python3 tests/smoke.py` dans un second terminal. Le [test navigateur](../tests/smoke.py) change de mode, écrit une note et vérifie sa persistance. Tester en complément le JSON sur un profil vierge, le clavier et les appareils tactiles.

Pour chaque scénario, noter environnement, révision, entrée fictive, résultat attendu, observation et statut. Distinguer réussi, échoué, bloqué et non exécuté. Conserver les preuves non sensibles. Vérifier aussi les [risques](SECURITY.md).
