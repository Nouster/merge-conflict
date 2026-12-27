---
mot: GZIP
titre: "Gzip"
niveau: 2
voir_aussi: ["ZIP", "DATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "La compression gzip réduit la taille des réponses HTTP."
    reponse: vrai
    explication: "Le client décompresse à la réception."
    phrase: "Content-Encoding indique la compression utilisée."
  - affirmation: "La compression gzip modifie le contenu de la réponse."
    reponse: faux
    explication: "Elle change seulement la taille transmise."
    phrase: "La compression ne change pas le contenu, seulement sa taille."
---

## Définition

Algorithme de **compression** souvent utilisé pour les réponses HTTP, indiqué par l'en-tête `Content-Encoding`.

## Analogie

Comme une valise sous vide : le même contenu, plus petit à transporter.

## En pratique

```properties
server.compression.enabled=true # compresse les réponses HTTP
```

## Pièges courants

- La compression ne change pas le contenu, seulement sa taille.
- Compresser des données déjà compressées n'apporte rien.

## À retenir

- Content-Encoding indique la compression utilisée.
- Réduit le poids des réponses JSON.
