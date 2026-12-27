---
mot: PAYLOAD
titre: "Payload"
niveau: 1
voir_aussi: ["STATUS", "DATA"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Le payload d'une requête HTTP peut être un corps au format JSON."
    reponse: vrai
    explication: "Le corps JSON est une forme courante de payload."
    phrase: "Le payload est le contenu utile"
  - affirmation: "Le payload contient forcément les en-têtes HTTP."
    reponse: faux
    explication: "Les en-têtes sont séparés du payload."
    phrase: "Le payload inclut toujours les en-têtes"
---

## Définition

Partie **utile** d'un message, celle qui porte les données, distincte des en-têtes qui décrivent l'envoi.

## Analogie

Comme le contenu d'un colis, par opposition à l'étiquette qui indique l'adresse.

## En pratique

```json
{
  "nom": "chat",
  "age": 3
}
```

## Pièges courants

- Le payload inclut toujours les en-têtes
- Un payload doit être du texte brut

## À retenir

- Le payload est le contenu utile
- Les en-têtes décrivent l'envoi
