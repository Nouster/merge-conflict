---
mot: CORPS
titre: Corps
niveau: 1
voir_aussi: [ENTETE, POST, JSON, REQUETE]
docs:
  - titre: MDN – Messages HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Messages
defis:
  - affirmation: "On peut mettre des paramètres dans le corps d'un GET : tous les serveurs les lisent."
    reponse: faux
    explication: "Beaucoup de serveurs et de proxys l'ignorent : on passe les paramètres dans l'URL."
    phrase: "Mettre des paramètres dans le corps d'un GET : beaucoup de serveurs et de proxys l'ignorent."
  - affirmation: "C'est Content-Type qui annonce le format du corps."
    reponse: vrai
    explication: "Par exemple application/json pour du JSON."
    phrase: "`Content-Type` annonce son format."
---

## Définition

Le **corps** (body) est la partie d'un message qui transporte les **données** : la page HTML, l'image, le JSON. Il vient **après une ligne vide**, sous les en-têtes ; son format est annoncé par `Content-Type`.

## Analogie

Le colis lui-même, alors que l'étiquette collée dessus (les en-têtes) dit ce qu'il contient.

## En pratique

```http
POST /avis HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json

{"livre": 42, "note": 5, "texte": "Superbe"}
```

## Pièges courants

- Mettre des paramètres dans le corps d'un GET : beaucoup de serveurs et de proxys l'ignorent.
- Annoncer un format et en envoyer un autre : `Content-Type: application/json` avec un formulaire.

## À retenir

- Les données, après une ligne vide.
- `Content-Type` annonce son format.
