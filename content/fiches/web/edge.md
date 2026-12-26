---
mot: EDGE
titre: "Nœud de périphérie"
niveau: 3
voir_aussi: [CDN, ANYCAST]
docs:
  - titre: "MDN – Glossaire : CDN"
    url: https://developer.mozilla.org/en-US/docs/Glossary/CDN
defis:
  - affirmation: "Un nœud edge ne garde jamais de copie."
    reponse: faux
    explication: "Il garde les réponses que le cache autorise à conserver."
    phrase: "Croire qu'un nœud edge stocke tout : il ne garde que ce que le cache autorise."
  - affirmation: "`CF-Cache-Status: HIT` indique une réponse servie depuis le cache."
    reponse: vrai
    explication: "Le nœud n'a pas eu besoin de contacter l'origine."
    phrase: "`CF-Cache-Status: HIT` indique une réponse servie depuis le cache."
---

## Définition

Un **nœud edge** est un serveur situé près des utilisateurs, dans un CDN ou une plateforme de calcul. Il sert les réponses en cache sans solliciter le serveur d'origine.

## Analogie

Une boulangerie de quartier qui a du pain en stock, au lieu d'aller le chercher à l'usine à chaque commande.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html
CF-Cache-Status: HIT
Age: 42
```

## Pièges courants

- Croire qu'un nœud edge stocke tout : il ne garde que ce que le cache autorise.
- Confondre edge et navigateur Microsoft Edge : ce sont deux sujets différents.

## À retenir

- Un nœud edge répond depuis le cache, près de l'utilisateur.
- `CF-Cache-Status: HIT` indique une réponse servie depuis le cache.
