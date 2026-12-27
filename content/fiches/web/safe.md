---
mot: SAFE
titre: "Méthode sûre"
niveau: 2
voir_aussi: [OPTIONS, READ]
docs:
  - titre: "MDN – Glossaire : Safe"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Safe
defis:
  - affirmation: "Une action qui modifie des données ne doit pas être faite en GET."
    reponse: vrai
    explication: "GET est sûre : un crawler ou un lien peut la déclencher sans intention."
    phrase: "Mettre une action qui modifie des données sur GET : un crawler ou un lien peut la déclencher."
  - affirmation: "Une méthode sûre ne peut jamais produire d'erreur."
    reponse: faux
    explication: "Une méthode sûre peut échouer, par exemple si la ressource n'existe pas ; elle ne modifie simplement rien."
    phrase: "Croire qu'une méthode sûre ne peut jamais échouer : sûre veut dire sans effet sur le serveur, pas sans erreur."
---

## Définition

Une méthode **sûre** ne modifie pas l'état du serveur : GET, HEAD et OPTIONS en font partie. Toute méthode sûre est aussi idempotente, mais l'inverse est faux.

## Analogie

Regarder une vitrine : on voit les articles, rien ne change dans la boutique.

## En pratique

```http
GET /articles/7 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Croire qu'une méthode sûre ne peut jamais échouer : sûre veut dire sans effet sur le serveur, pas sans erreur.
- Mettre une action qui modifie des données sur GET : un crawler ou un lien peut la déclencher.

## À retenir

- Sûre = sans effet sur le serveur.
- Une méthode sûre est toujours idempotente.
