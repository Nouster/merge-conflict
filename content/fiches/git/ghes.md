---
mot: "GHES"
titre: "GitHub Enterprise Server"
niveau: 3
voir_aussi: [GLAB, PROXY]
docs:
  - titre: "Documentation GitHub – GitHub Enterprise Server"
    url: https://docs.github.com/en/enterprise-server/admin/overview/about-github-enterprise-server
defis:
  - affirmation: "GHES est toujours à jour comme github.com."
    reponse: faux
    explication: "Il suit ses propres versions."
    phrase: "Supposer les mêmes fonctions que sur github.com."
  - affirmation: "`--hostname` vise le serveur."
    reponse: vrai
    explication: "L'entreprise l'héberge."
    phrase: "L'entreprise l'héberge."
---

## Définition

**GHES** est la version de GitHub **auto-hébergée** par une entreprise.

## Analogie

La cantine installée dans ses propres murs.

## En pratique

```bash
GH_HOST=github.exemple.com gh repo list
```

## Pièges courants

- Supposer les mêmes fonctions que sur github.com.
- Oublier de préciser l'hôte à `gh`.

## À retenir

- L'entreprise l'héberge.
- Les fonctions arrivent par versions.
