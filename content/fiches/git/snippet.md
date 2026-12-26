---
mot: "SNIPPET"
titre: "Snippet"
niveau: 1
voir_aussi: ["GIST", "GITLAB"]
docs:
  - titre: "Documentation GitLab – Snippet"
    url: https://docs.gitlab.com/user/snippets/
defis:
  - affirmation: "Un snippet est un commit sur la branche principale."
    reponse: faux
    explication: "Il vit à part des fichiers."
    phrase: "Y coller un jeton ou un mot de passe."
  - affirmation: "C'est l'équivalent du gist de GitHub."
    reponse: vrai
    explication: "Un snippet partage un petit morceau de code."
    phrase: "Un snippet partage un petit morceau de code."
---

## Définition

Un **snippet** est un **extrait de code** enregistré sur GitLab et partagé **hors des fichiers du dépôt**.

## Analogie

Un bloc-notes de recettes à côté du livre de cuisine.

## En pratique

```bash
glab snippet create --title "alias" alias.sh
git config --global alias.st status
```

## Pièges courants

- Y coller un jeton ou un mot de passe.
- Utiliser un snippet pour du code qui doit être testé.

## À retenir

- Un snippet partage un petit morceau de code.
- Il a sa propre visibilité.
