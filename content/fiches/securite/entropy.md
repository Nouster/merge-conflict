---
mot: ENTROPY
titre: Entropie
niveau: 1
voir_aussi: [LENGTH, PASSPHRASE, BRUTEFORCE]
docs:
  - titre: ANSSI – Calculer la force d'un mot de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Un mot de passe choisi par un humain a toute l'entropie de sa longueur."
    reponse: faux
    explication: "Les humains suivent des habitudes."
    phrase: "Un mot de passe inventé par un humain a moins d'entropie qu'il n'y paraît."
  - affirmation: "L'entropie se mesure en bits."
    reponse: vrai
    explication: "Chaque bit double le nombre d'essais."
    phrase: "L'entropie se mesure en bits ; chaque bit double les essais."
---

## Définition

L'**entropie** mesure l'**imprévisibilité** d'un secret, en **bits**. Chaque bit en plus **double** le nombre d'essais nécessaires. Un mot de passe tiré au hasard sur 12 caractères variés dépasse 70 bits ; un mot de passe « inventé » en a beaucoup moins, car il suit des schémas connus.

## Analogie

Le nombre de pièces lancées à pile ou face : chaque pièce en plus double les issues possibles.

## En pratique

```bash
# 5 mots tirés dans une liste de 7 776 : environ 64 bits
python3 -c "import math; print(round(5 * math.log2(7776)))"
```

## Pièges courants

- Juger un mot de passe à son air compliqué plutôt qu'à la façon dont il a été tiré.
- Utiliser `Math.random()` pour générer un secret : son hasard est prévisible.

## À retenir

- L'entropie se mesure en bits ; chaque bit double les essais.
- Un mot de passe inventé par un humain a moins d'entropie qu'il n'y paraît.
