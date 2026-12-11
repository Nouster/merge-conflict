---
mot: BLAME
titre: git blame
niveau: 3
voir_aussi: [LOG, BISECT, DIFF]
docs:
  - titre: Documentation Git – git blame
    url: https://git-scm.com/docs/git-blame
defis:
  - affirmation: "`--ignore-rev` permet de sauter un commit de reformatage dans blame."
    reponse: vrai
    explication: "Sinon, toutes les lignes pointent vers lui."
    phrase: "S'arrêter au commit de reformatage qui a touché toutes les lignes : utiliser `--ignore-rev`."
  - affirmation: "`git blame` sert surtout à trouver un coupable."
    reponse: faux
    explication: "Il sert à retrouver le contexte d'une ligne."
    phrase: "Pour retrouver le contexte, pas un coupable."
---

## Définition

**`git blame`** affiche, pour chaque ligne d'un fichier, le **dernier commit** qui l'a modifiée, son auteur et sa date. Malgré son nom, il sert à retrouver le **contexte** d'une ligne : en ouvrant le commit, on lit le message et le ticket qui expliquent pourquoi elle existe.

## Analogie

Les annotations dans la marge d'un manuscrit : à côté de chaque phrase, qui l'a écrite et quand, pour aller demander pourquoi.

## En pratique

```bash
git blame src/Panier.java
# a1b2c3d4 (Ada 2026-11-02) double total = calculer();
git blame -L 40,60 src/Panier.java    # seulement les lignes 40 à 60
git show a1b2c3d4                     # le commit complet, avec son message
```

## Pièges courants

- S'en servir pour accuser quelqu'un plutôt que pour comprendre.
- S'arrêter au commit de reformatage qui a touché toutes les lignes : utiliser `--ignore-rev`.
- Oublier de lire le message du commit, qui contient l'explication.

## À retenir

- Qui a modifié chaque ligne, et quand.
- Pour retrouver le contexte, pas un coupable.
- Puis `git show` sur le commit.
