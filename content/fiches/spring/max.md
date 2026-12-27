---
mot: MAX
titre: "MAX (SQL)"
niveau: 2
voir_aussi: ["NULL", "LOOKUP"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "MAX ignore les valeurs NULL lors du calcul."
    reponse: vrai
    explication: "Les NULL ne participent pas à la comparaison."
    phrase: "Agrège plusieurs lignes en une seule valeur."
  - affirmation: "MAX renvoie la somme de la colonne."
    reponse: faux
    explication: "La somme s'obtient avec SUM."
    phrase: "MAX ignore les valeurs NULL, il ne les compte pas comme zéro."
---

## Définition

Fonction d'**agrégation** SQL qui renvoie la **plus grande valeur** d'une colonne parmi les lignes sélectionnées.

## Analogie

Comme repérer le plus grand nombre sur une liste de notes.

## En pratique

```text
SELECT MAX(montant) FROM commande; -- plus grande valeur de la colonne
```

## Pièges courants

- MAX ignore les valeurs NULL, il ne les compte pas comme zéro.
- Sans GROUP BY, la fonction résume toute la table.

## À retenir

- Agrège plusieurs lignes en une seule valeur.
- Fonctionne aussi sur des dates ou des textes.
