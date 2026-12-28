---
mot: DELIVERY
titre: "Garanties de livraison"
niveau: 3
voir_aussi: ["ACK", "PIPELINE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "At-least-once peut livrer un message en double."
    reponse: vrai
    explication: "Un renvoi après un accusé manquant crée un doublon."
    phrase: "Choisir selon perte et doublons"
  - affirmation: "Exactly-once est toujours gratuit en performance."
    reponse: faux
    explication: "Il coûte plus de ressources."
    phrase: "Croire « exactement une fois » gratuit : cette garantie coûte en débit et en complexité."
---

## Définition

Niveau de **garantie d'envoi** d'un message : au plus une fois, au moins une fois, ou exactement une fois.

## Analogie

Comme un envoi postal : en recommandé, on sait qu'il est bien arrivé.

## En pratique

```text
at-most-once : peut être perdu
at-least-once : peut être reçu en double
exactly-once : une seule fois, plus coûteux
```

## Pièges courants

- Croire « exactement une fois » gratuit : cette garantie coûte en débit et en complexité.
- Oublier les doublons avec « au moins une fois » : le traitement doit les supporter.

## À retenir

- Choisir selon perte et doublons
- Traitement idempotent conseillé
