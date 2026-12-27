---
mot: TABLE
titre: Tables de données de test
niveau: 3
voir_aussi: [ROW, COLUMN, GHERKIN, EACH]
docs:
  - titre: Cucumber – Gherkin Reference
    url: https://cucumber.io/docs/gherkin/reference/
defis:
  - affirmation: "Les `Examples` rejouent le scénario pour chaque ligne."
    reponse: vrai
    explication: "La table d'une étape ne le fait pas."
    phrase: "Les `Examples` rejouent le scénario ligne par ligne."
  - affirmation: "La table d'une étape relance le scénario pour chaque ligne."
    reponse: faux
    explication: "Elle est passée en une fois à l'étape."
    phrase: "Croire que la table d'une étape relance le scénario : ce sont les `Examples` qui le font."
---

## Définition

Une table de données **range plusieurs valeurs en lignes et colonnes sous une étape**. Le code de l'étape la reçoit et l'exploite.

## Analogie

Un bon de commande en colonnes, plus lisible qu'une longue phrase.

## En pratique

```text
Scénario: Total du panier
  Étant donné les articles
    | nom    | prix |
    | stylo  | 2    |
    | cahier | 3    |
  Alors le total est 5
```

## Pièges courants

- Croire que la table d'une étape relance le scénario : ce sont les `Examples` qui le font.
- Oublier la ligne d'en-tête attendue par le code de l'étape.

## À retenir

- Une table accompagne une étape.
- Les `Examples` rejouent le scénario ligne par ligne.
