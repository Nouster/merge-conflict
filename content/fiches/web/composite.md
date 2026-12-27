---
mot: "COMPOSITE"
titre: "Clé composite"
niveau: 2
voir_aussi: [FILTERING, PATTERN]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Identifier
defis:
  - reponse: vrai
    affirmation: "Dans une URL, une clé composite se représente souvent par plusieurs segments ou paramètres."
    explication: "L'unicité porte sur la combinaison des champs, pas sur un seul."
    phrase: "Dans une URL, une clé composite se représente souvent par plusieurs segments ou paramètres."
  - reponse: faux
    affirmation: "Une clé composite doit toujours être un nombre entier."
    explication: "Une clé composite combine plusieurs champs, qui peuvent être de types différents."
    phrase: "Ne pas confondre clé composite et clé simple : ici l'unicité vient de la combinaison de champs."
---

## Définition

Une clé **composite** est un identifiant formé de plusieurs champs, comme le numéro de commande et le numéro de ligne, qui ne sont uniques qu'ensemble. En API, on la représente souvent par plusieurs segments ou paramètres.

## Analogie

C'est une adresse qui combine la rue et le numéro : le numéro seul ne suffit pas.

## En pratique

```json
{
  "commande": 4821,
  "ligne": 3,
  "produit": "CLAVIER-AZERTY"
}
```

## Pièges courants

- Ne pas confondre clé composite et clé simple : ici l'unicité vient de la combinaison de champs.
- Un seul des champs ne suffit pas à identifier la ligne, même s'il est présent partout.

## À retenir

- Une clé composite est unique par l'ensemble de ses champs.
- Dans une URL, une clé composite se représente souvent par plusieurs segments ou paramètres.
