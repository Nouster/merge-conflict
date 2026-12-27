---
mot: LENGTH
titre: Longueur d'un mot de passe
niveau: 1
voir_aussi: [ENTROPY, PASSPHRASE, BRUTEFORCE]
docs:
  - titre: ANSSI – Recommandations relatives à l'authentification multifacteur et aux mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Ajouter un chiffre à la fin compte plus qu'ajouter quatre lettres."
    reponse: faux
    explication: "La longueur l'emporte."
    phrase: "La longueur l'emporte sur la complexité."
  - affirmation: "Chaque caractère en plus multiplie le nombre d'essais nécessaires."
    reponse: vrai
    explication: "La croissance est exponentielle."
    phrase: "Chaque caractère ajouté multiplie le nombre d'essais."
---

## Définition

La **longueur** est le critère qui pèse le plus dans la solidité d'un mot de passe. Chaque caractère ajouté **multiplie** le nombre de combinaisons à essayer. Les recommandations actuelles demandent au moins **12 caractères**, et préfèrent la longueur aux règles compliquées.

## Analogie

Un code de cadenas : passer de 3 à 6 molettes, c'est passer de mille à un million de combinaisons.

## En pratique

```bash
# Nombre de combinaisons pour 26 lettres minuscules
echo "8 lettres  : $((26**8))"
echo "12 lettres : $((26**12))"
```

## Pièges courants

- Croire qu'un mot de passe court mais « compliqué » vaut un long.
- Imposer une longueur maximale très basse sur son propre site.

## À retenir

- La longueur l'emporte sur la complexité.
- Chaque caractère ajouté multiplie le nombre d'essais.
