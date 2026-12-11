---
mot: VERBOSE
titre: Mode verbeux
niveau: 3
voir_aussi: [CURL, DIAGNOSTIC, ENTETE]
docs:
  - titre: curl – Options
    url: https://curl.se/docs/manpage.html#-v
defis:
  - affirmation: "`curl -v` affiche seulement le corps de la réponse."
    reponse: faux
    explication: "Il montre tout l'échange."
    phrase: "`curl -v` montre tout l'échange, pas seulement le corps."
  - affirmation: "En mode verbeux, on voit la poignée de main TLS."
    reponse: vrai
    explication: "Et les en-têtes envoyés."
    phrase: "On y voit la poignée de main TLS et les en-têtes envoyés."
---

## Définition

Le mode **verbeux** (`-v`) fait afficher à un outil **tout ce qu'il fait** : résolution DNS, connexion, poignée de main TLS, en-têtes envoyés (`>`) et reçus (`<`). C'est le premier réflexe quand une requête se comporte bizarrement.

## Analogie

Un témoin bavard qui raconte tout, même les détails qu'on ne lui demandait pas.

## En pratique

```bash
curl -v https://api.exemple.fr/livres/42
# > GET /livres/42 HTTP/2
# < HTTP/2 404
```

## Pièges courants

- Copier une sortie verbeuse dans un ticket public avec le jeton `Authorization` visible.
- Chercher un problème d'en-tête sans activer le mode verbeux.

## À retenir

- `curl -v` montre tout l'échange, pas seulement le corps.
- On y voit la poignée de main TLS et les en-têtes envoyés.
