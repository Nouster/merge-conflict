---
mot: SIGNATURE
titre: "Signature JWT"
niveau: 3
voir_aussi: ["CLAIM", "KEYSTORE"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "La signature d'un JWT permet de détecter une modification du contenu."
    reponse: vrai
    explication: "Toute altération rend la vérification impossible."
    phrase: "Garantit l'intégrité"
  - affirmation: "La signature d'un JWT chiffre son contenu."
    reponse: faux
    explication: "Elle garantit l'intégrité, pas la confidentialité."
    phrase: "Garantit l'intégrité"
---

## Définition

Troisième partie d'un jeton qui **prouve qu'il n'a pas été modifié**.

## Analogie

Comme un sceau de cire sur une lettre : toute ouverture se voit.

## En pratique

```text
eyJhbGciOi.eyJzdWIiOiJhZGEifQ.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk
```

## Pièges courants

- Croire qu'elle cache le contenu : elle prouve seulement qu'il n'a pas changé.
- Lire le jeton sans la vérifier : n'importe qui peut en fabriquer un.

## À retenir

- Garantit l'intégrité
- Ne cache pas le contenu
