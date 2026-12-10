---
mot: HTTPIE
titre: HTTPie
niveau: 3
voir_aussi: [CURL, POSTMAN, JSON]
docs:
  - titre: HTTPie – Documentation
    url: https://httpie.io/docs/cli
defis:
  - affirmation: "HTTPie envoie des formulaires par défaut, comme curl."
    reponse: faux
    explication: "Il envoie du JSON par défaut."
    phrase: "HTTPie envoie du JSON par défaut."
  - affirmation: "HTTPie colore et met en forme les réponses JSON."
    reponse: vrai
    explication: "Lisible sans outil en plus."
    phrase: "Il colore et met en forme les réponses JSON."
---

## Définition

**HTTPie** est un client HTTP en ligne de commande pensé pour être **lisible** : `http GET exemple.fr/livres`. Il envoie du **JSON** par défaut avec `champ=valeur`, et colore la réponse. C'est une alternative confortable à `curl` pour tester une API.

## Analogie

Une calculatrice avec un grand écran : elle fait pareil, mais se lit mieux.

## En pratique

```bash
http POST api.exemple.fr/livres titre=Dune pages:=412
```

## Pièges courants

- Supposer qu'HTTPie est installé sur un serveur où seul `curl` existe.
- Oublier `:=` pour un nombre : `pages=412` part en texte.

## À retenir

- HTTPie envoie du JSON par défaut.
- Il colore et met en forme les réponses JSON.
