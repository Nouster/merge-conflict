---
mot: BULK
titre: "Opérations en lot"
niveau: 3
voir_aussi: ["PESSIMIST", "ORDER"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Regrouper les insertions réduit le nombre d'allers-retours avec la base."
    reponse: vrai
    explication: "Le volume est envoyé par lots."
    phrase: "Regrouper les écritures"
  - affirmation: "Écrire ligne par ligne est toujours plus rapide qu'un lot."
    reponse: faux
    explication: "Les lots réduisent les allers-retours."
    phrase: "Le lot est toujours plus lent"
---

## Définition

Écrire **un grand volume de lignes d'un coup**, au lieu d'une requête par ligne.

## Analogie

Comme poster un colis de 50 lettres en un seul envoi plutôt que 50 timbres séparés.

## En pratique

```properties
spring.jpa.properties.hibernate.jdbc.batch_size=50 # 50 insertions par lot
```

## Pièges courants

- Le lot est toujours plus lent
- Il faut un appel à save par ligne

## À retenir

- Regrouper les écritures
- batch_size règle la taille du lot
