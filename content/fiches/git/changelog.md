---
mot: CHANGELOG
titre: Changelog
niveau: 2
voir_aussi: [RELEASE, SEMVER, TAG, MESSAGE]
docs:
  - titre: Keep a Changelog
    url: https://keepachangelog.com/fr/1.1.0/
defis:
  - affirmation: "Un changelog est la sortie de `git log`."
    reponse: faux
    explication: "Il est écrit pour les utilisateurs : ce qui a été ajouté, corrigé ou supprimé."
    phrase: "Copier-coller `git log` : le texte parle aux développeurs, pas aux utilisateurs."
  - affirmation: "On garde une section « Unreleased » en haut du fichier."
    reponse: vrai
    explication: "Elle accueille les changements en attendant la prochaine version."
    phrase: "Version par version, pour les utilisateurs."
---

## Définition

Un **changelog** est un **fichier qui liste, version par version**, ce qui a été **ajouté, corrigé ou supprimé**. Il est écrit **pour les utilisateurs** et se tient à jour à chaque release.

## Analogie

Le carnet d'entretien d'une voiture : à chaque passage, ce qui a été fait.

## En pratique

```bash
cat CHANGELOG.md
# ## [Unreleased]
# ### Ajouté
# - Panier
# ## [1.4.0]
# ### Corrigé
# - Calcul de la TVA
git log --oneline v1.3.0..v1.4.0     # la matière première, à reformuler
```

## Pièges courants

- Copier-coller `git log` : le texte parle aux développeurs, pas aux utilisateurs.
- Ne l'écrire qu'au moment de la release : on a oublié la moitié.

## À retenir

- Version par version, pour les utilisateurs.
- Section « Unreleased » en haut.
