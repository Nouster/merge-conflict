---
mot: DOWN
titre: "Statut DOWN"
niveau: 3
voir_aussi: ["UPTIME", "HOST"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Un statut DOWN fait répondre la sonde de santé avec HTTP 503."
    reponse: vrai
    explication: "Les load balancers détectent ainsi l'instance défaillante."
    phrase: "Composant injoignable"
  - affirmation: "Le statut DOWN renvoie toujours HTTP 200."
    reponse: faux
    explication: "Une appli DOWN renvoie 503."
    phrase: "Oublier que le code HTTP change : la santé `DOWN` répond 503."
---

## Définition

Statut de santé **hors service** renvoyé par Actuator quand un composant ne répond plus.

## Analogie

Comme un voyant rouge sur le tableau de bord d'une voiture.

## En pratique

```json
{
  "status": "DOWN",
  "components": { "db": { "status": "DOWN" } }
}
```

## Pièges courants

- Lire `DOWN` comme un redémarrage : il signale qu'un composant ne répond pas.
- Oublier que le code HTTP change : la santé `DOWN` répond 503.

## À retenir

- Composant injoignable
- HTTP 503 pour la sonde
