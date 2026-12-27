---
mot: NOTES
titre: "Notes de version"
niveau: 1
voir_aussi: [PHASE, SNAPSHOT, APT]
docs:
  - titre: "GitHub Docs – Notes de version"
    url: https://docs.github.com/en/repositories/releasing-projects-on-github/automatically-generated-release-notes
defis:
  - affirmation: "Des notes de version parlent des effets pour l'utilisateur."
    reponse: vrai
    explication: "Elles s'adressent à ceux qui l'utilisent."
    phrase: "Ce qui change pour l'utilisateur."
  - affirmation: "La liste brute des commits est toujours une bonne note de version."
    reponse: faux
    explication: "Cacher un changement incompatible casse ses utilisateurs."
    phrase: "La liste des commits n'est pas une note : l'utilisateur veut les effets."
---

## Définition

Les **release notes** disent ce qui change dans une version. Elles s'adressent à ceux qui l'utilisent.

## Analogie

L'affiche « nouveautés » à l'entrée.

## En pratique

```bash
gh release create v2.5.0 --generate-notes
```

## Pièges courants

- La liste des commits n'est pas une note : l'utilisateur veut les effets.
- Cacher un changement incompatible casse ses utilisateurs.

## À retenir

- Ce qui change pour l'utilisateur.
- Publiées avec la version.
