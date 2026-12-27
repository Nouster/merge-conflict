---
mot: "LINEAR"
titre: "Historique linéaire"
niveau: 2
voir_aussi: [FASTFORWARD, DAG]
docs:
  - titre: "Documentation GitHub – Historique linéaire"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
defis:
  - affirmation: "Un historique linéaire contient des commits de fusion."
    reponse: faux
    explication: "Il n'en contient pas."
    phrase: "Rebaser une branche partagée pour obtenir une belle ligne."
  - affirmation: "Une règle de protection peut l'exiger."
    reponse: vrai
    explication: "Pas de commit de fusion."
    phrase: "Pas de commit de fusion."
---

## Définition

Un historique **linéaire** n'a **aucun commit de fusion** : chaque commit a un seul parent.

## Analogie

Un fil sans nœud.

## En pratique

```bash
git pull --rebase
git merge --ff-only idee
```

## Pièges courants

- Rebaser une branche partagée pour obtenir une belle ligne.
- Confondre linéaire et sans branches de travail.

## À retenir

- Pas de commit de fusion.
- Rebase et squash le permettent.
