---
mot: POSTMAN
titre: Postman
niveau: 2
voir_aussi: [CURL, DOCUMENTATION, REQUETE]
docs:
  - titre: Postman – Documentation
    url: https://learning.postman.com/docs/introduction/overview/
defis:
  - affirmation: "Postman ne sert qu'aux requêtes GET."
    reponse: faux
    explication: "Toutes les méthodes, en-têtes et corps."
    phrase: "Postman envoie toutes les méthodes, avec en-têtes et corps."
  - affirmation: "Une collection Postman se partage avec l'équipe."
    reponse: vrai
    explication: "Les requêtes deviennent une doc vivante."
    phrase: "Une collection partagée sert de doc vivante à l'équipe."
---

## Définition

**Postman** est une application pour **composer** des requêtes HTTP (méthode, en-têtes, corps), les **ranger** en collections et les **partager**. On y définit des variables d'environnement et des tests sur les réponses. C'est l'équivalent graphique de `curl`.

## Analogie

Un carnet de recettes partagé : chaque requête est notée, prête à refaire.

## En pratique

```bash
# La même requête qu'un clic sur Send dans Postman
curl -X POST https://api.exemple.fr/livres \
  -H "Content-Type: application/json" \
  -d '{"titre": "Dune"}'
```

## Pièges courants

- Enregistrer un vrai jeton secret dans une collection partagée.
- Garder ses requêtes de test pour soi au lieu de les partager.

## À retenir

- Postman envoie toutes les méthodes, avec en-têtes et corps.
- Une collection partagée sert de doc vivante à l'équipe.
