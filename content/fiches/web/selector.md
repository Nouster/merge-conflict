---
mot: SELECTOR
titre: Sélecteur CSS
niveau: 1
voir_aussi: [CLASS, CASCADE]
docs:
  - titre: MDN – Sélecteur CSS
    url: https://developer.mozilla.org/en-US/docs/Glossary/CSS_selector
defis:
  - affirmation: "Un sélecteur désigne les éléments auxquels une règle CSS s'applique."
    reponse: vrai
    explication: "Il précède les accolades et choisit les cibles, par balise, classe ou relation."
    phrase: "Croire qu'un sélecteur change le style : il désigne seulement les cibles, les déclarations appliquent le style."
  - affirmation: "Le sélecteur * désigne uniquement le premier élément de la page."
    reponse: faux
    explication: "L'astérisque cible tous les éléments de la page."
    phrase: "Penser que * ne cible qu'un élément : il désigne tous les éléments, sans exception."
---

## Définition

Un **sélecteur** CSS désigne les **éléments** auxquels une règle s'applique : par nom de balise, par classe, par identifiant ou par relation avec un autre élément. Il se place avant les accolades.

## Analogie

Une adresse postale : elle désigne les destinataires, sans dire quoi leur livrer.

## En pratique

```text
h1 { color: navy; }
ul > li { margin: 0; }
# h1 et chaque li enfant direct d'une ul sont ciblés
```

## Pièges courants

- Croire qu'un sélecteur change le style : il désigne seulement les cibles, les déclarations appliquent le style.
- Penser que * ne cible qu'un élément : il désigne tous les éléments, sans exception.

## À retenir

- Le sélecteur désigne, la déclaration applique.
- Plus le sélecteur est précis, plus la règle est spécifique.
