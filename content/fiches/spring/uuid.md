---
mot: UUID
titre: "UUID"
niveau: 2
voir_aussi: ["DATE", "ZIP"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un UUID aléatoire peut être créé sans consulter la base."
    reponse: vrai
    explication: "Il est généré côté application, sans séquence."
    phrase: "Pas besoin de séquence en base pour le créer."
  - affirmation: "Un UUID est forcément un entier auto-incrémenté."
    reponse: faux
    explication: "C'est un identifiant de 128 bits, pas une séquence."
    phrase: "Un UUID est plus long qu'un entier, donc plus lourd en index."
---

## Définition

Identifiant de **128 bits**, souvent généré **aléatoirement**, qui peut être créé sans coordination entre les systèmes.

## Analogie

Comme un numéro de billet tiré au hasard, sans passer par un guichet central.

## En Java

```java
@Id
private UUID id = UUID.randomUUID(); // identifiant généré côté application
```

## Pièges courants

- Un UUID est plus long qu'un entier, donc plus lourd en index.
- Un UUID n'est pas un secret : il ne sert pas d'authentification.

## À retenir

- Pas besoin de séquence en base pour le créer.
- Format texte de 36 caractères, avec tirets.
