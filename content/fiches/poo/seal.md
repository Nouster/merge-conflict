---
mot: SEAL
titre: Type scellé (sealed)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Type scellé (sealed)
  url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html
defis:
- affirmation: Un type sealed limite l'héritage aux sous-types autorisés.
  reponse: vrai
  explication: permits nomme les sous-types autorisés.
  phrase: permits nomme les sous-types autorisés.
- affirmation: Une classe qui hérite d'un type sealed peut omettre final, sealed et non-sealed.
  reponse: faux
  explication: Elle doit être final, sealed ou non-sealed.
  phrase: 'Oublier de qualifier une sous-classe : elle doit être final, sealed ou non-sealed.'
---

## Définition

Un type scellé **fixe la liste de ses sous-types autorisés**. Le compilateur connaît alors tous les cas possibles.

## Analogie

Une liste d'héritiers inscrite chez le notaire : personne d'autre ne peut s'ajouter.

## En Java

```java
sealed interface Forme permits Rond, Carre {} // liste fermée
record Rond(double r) implements Forme {}
record Carre(double c) implements Forme {}
```

## Pièges courants

- Oublier de qualifier une sous-classe : elle doit être final, sealed ou non-sealed.
- Confondre avec final : final interdit tout héritage, sealed en autorise certains.

## À retenir

- permits nomme les sous-types autorisés.
- Un switch peut alors couvrir tous les cas.
