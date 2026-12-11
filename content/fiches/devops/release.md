---
mot: RELEASE
titre: Release
niveau: 1
voir_aussi: [VERSION, ARTEFACT, DEPLOIEMENT]
docs:
  - titre: GitHub Docs – About releases
    url: https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
defis:
  - affirmation: "Des notes de version listent les commits."
    reponse: faux
    explication: "Elles expliquent les changements aux utilisateurs."
    phrase: "Des notes de version qui listent les commits au lieu d'expliquer les changements."
  - affirmation: "On ne modifie pas une release déjà publiée : on en crée une nouvelle."
    reponse: vrai
    explication: "Une version publiée est figée."
    phrase: "Modifier une release déjà publiée au lieu d'en créer une nouvelle."
---

## Définition

Une **release** est une version **publiée** : un tag Git, des **notes de version** (ce qui change pour l'utilisateur) et, souvent, des fichiers à télécharger. Sur GitHub, elle peut être créée automatiquement par la pipeline à chaque tag.

## Analogie

La sortie officielle d'un album : une date, une liste de titres, et un disque qu'on peut acheter. Les maquettes d'avant ne comptent pas.

## En pratique

```bash
git tag -a v1.3.0 -m "v1.3.0"
git push origin v1.3.0
gh release create v1.3.0 target/app.jar --title "v1.3.0" --notes "Nouvelles branches : Git, SQL"
```

## Pièges courants

- Des notes de version qui listent les commits au lieu d'expliquer les changements.
- Publier une release sans l'avoir testée en recette.
- Modifier une release déjà publiée au lieu d'en créer une nouvelle.

## À retenir

- Tag + notes + fichiers.
- Écrite pour les utilisateurs.
- Automatisable depuis la pipeline.
