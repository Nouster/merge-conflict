---
mot: "NULL"
titre: "NULL"
niveau: 2
voir_aussi: ["MAX", "LOOKUP"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "WHERE colonne = NULL ne renvoie jamais de ligne."
    reponse: vrai
    explication: "Une comparaison avec NULL n'est ni vraie ni fausse."
    phrase: "Tester avec IS NULL ou IS NOT NULL."
  - affirmation: "NULL est équivalent à zéro en SQL."
    reponse: faux
    explication: "C'est une absence de valeur, distincte de 0."
    phrase: "WHERE email = NULL ne renvoie aucune ligne."
---

## Définition

Marqueur d'**absence de valeur**. Ce n'est pas zéro ni une chaîne vide : toute comparaison avec `=` reste **inconnue**.

## Analogie

Comme une case laissée vide sur un formulaire, qui n'est ni oui ni non.

## En pratique

```text
SELECT * FROM client WHERE email IS NULL; -- IS, pas = pour tester l'absence
```

## Pièges courants

- WHERE email = NULL ne renvoie aucune ligne.
- NULL n'est pas égal à zéro ni à une chaîne vide.

## À retenir

- Tester avec IS NULL ou IS NOT NULL.
- Une valeur absente se propage dans les calculs.
