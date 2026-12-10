---
mot: PHRASE
titre: Phrase de passe
niveau: 1
voir_aussi: [LONGUEUR, ENTROPIE, MOTDEPASSE]
docs:
  - titre: CNIL – Générer un mot de passe solide
    url: https://www.cnil.fr/fr/generer-un-mot-de-passe-solide
defis:
  - affirmation: "Une phrase de passe tirée d'une citation célèbre est sûre."
    reponse: faux
    explication: "Les citations sont dans les listes d'attaque."
    phrase: "Prendre une citation, un titre de chanson ou une phrase de film : elles sont dans les listes d'attaque."
  - affirmation: "Quatre ou cinq mots tirés au hasard font une phrase de passe solide."
    reponse: vrai
    explication: "Longue et facile à retenir."
    phrase: "Quatre ou cinq mots tirés au hasard font une phrase de passe solide."
---

## Définition

Une **phrase de passe** est faite de plusieurs **mots choisis au hasard** : `cheval-agrafe-batterie-correct`. Elle est **longue**, donc difficile à deviner, et plus facile à retenir qu'un mot tordu comme `P@ssw0rd!`. Le hasard doit venir d'un tirage (dés, générateur), pas de l'inspiration.

## Analogie

Un cadenas à quatre molettes de mots : chaque molette multiplie les combinaisons.

## En pratique

```bash
# Tirer 5 mots au hasard dans une liste
shuf -n 5 --random-source=/dev/urandom liste-de-mots.txt | paste -sd-
```

## Pièges courants

- Prendre une citation, un titre de chanson ou une phrase de film : elles sont dans les listes d'attaque.
- Choisir soi-même les mots « au hasard » : on retombe sur des mots courants et liés entre eux.

## À retenir

- Quatre ou cinq mots tirés au hasard font une phrase de passe solide.
- Le hasard doit venir d'un tirage, pas de l'inspiration.
