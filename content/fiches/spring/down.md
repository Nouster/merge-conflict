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
    phrase: "DOWN signifie que l'appli a redémarré"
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

- DOWN signifie que l'appli a redémarré
- Le statut DOWN répond toujours HTTP 200

## À retenir

- Composant injoignable
- HTTP 503 pour la sonde
