---
mot: SPONSOR
titre: GitHub Sponsors
niveau: 1
voir_aussi: []
docs:
- titre: Documentation GitHub Sponsors
  url: https://docs.github.com/en/sponsors
defis:
- affirmation: Le fichier .github/FUNDING.yml fait apparaître le bouton de soutien d'un dépôt.
  reponse: vrai
  explication: Le fichier FUNDING.yml affiche le bouton.
  phrase: Le fichier FUNDING.yml affiche le bouton
- affirmation: Devenir sponsor d'un dépôt donne le droit d'y pousser des commits.
  reponse: faux
  explication: Il donne de l'argent, pas des permissions.
  phrase: 'Croire qu''un sponsor obtient des droits sur le code : il donne de l''argent, pas des permissions.'
---

## Définition

Un sponsor **finance un développeur ou une organisation** via GitHub Sponsors. Le but est de faire vivre des projets libres souvent maintenus bénévolement.

## Analogie

Le pourboire régulier donné à un musicien de rue dont on profite chaque matin.

## En pratique

```yaml
# .github/FUNDING.yml
github: [octocat]   # affiche le bouton Sponsor
open_collective: mon-projet
custom: ["https://exemple.org/dons"]
```

## Pièges courants

- Croire qu'un sponsor obtient des droits sur le code : il donne de l'argent, pas des permissions.
- Placer FUNDING.yml à la racine : le fichier doit se trouver dans le dossier .github.

## À retenir

- Le fichier FUNDING.yml affiche le bouton
- Soutenir ne donne aucun droit d'écriture
