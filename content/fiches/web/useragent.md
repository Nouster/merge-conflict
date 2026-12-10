---
mot: USERAGENT
titre: En-tête User-Agent
niveau: 2
voir_aussi: [ENTETE, NAVIGATEUR, REQUETE]
docs:
  - titre: MDN – User-Agent
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/User-Agent
defis:
  - affirmation: "On peut se fier au User-Agent pour savoir qui appelle."
    reponse: faux
    explication: "N'importe quel client peut l'écrire comme il veut."
    phrase: "Le User-Agent est une déclaration, pas une preuve."
  - affirmation: "`curl` envoie son propre User-Agent."
    reponse: vrai
    explication: "`curl/8.5.0`, par exemple."
    phrase: "Chaque client envoie le sien, même `curl`."
---

## Définition

**User-Agent** est l'en-tête où le client se **présente** : navigateur, version, système, ou nom d'un outil comme `curl`. C'est une **déclaration**, pas une preuve : n'importe quel programme peut en envoyer un faux.

## Analogie

Un badge écrit à la main : utile pour se présenter, pas pour prouver qui on est.

## En pratique

```http
GET / HTTP/1.1
Host: exemple.fr
User-Agent: curl/8.5.0
```

## Pièges courants

- Bloquer ou autoriser un accès sur la seule foi du User-Agent.
- Servir un site différent selon le navigateur au lieu de tester les fonctions disponibles.

## À retenir

- Le User-Agent est une déclaration, pas une preuve.
- Chaque client envoie le sien, même `curl`.
