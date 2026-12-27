---
mot: RELEASE
titre: Version publiée
niveau: 2
voir_aussi: [STABLE, BETA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Git
defis:
  - reponse: vrai
    affirmation: "Une release est une version figée, étiquetée et publiée."
    explication: "Elle ne change plus une fois publiée."
    phrase: "Une release est une version figée, étiquetée et publiée."
  - reponse: faux
    affirmation: "Une release peut être modifiée après publication sans changer de numéro."
    explication: "Une correction donne une nouvelle version."
    phrase: "Une release ne se modifie pas : une correction donne une nouvelle version."
---

## Définition

Une **release** est une version figée d'un logiciel, étiquetée et publiée pour que les utilisateurs l'installent. Elle est souvent accompagnée de notes qui décrivent les changements.

## Analogie

C'est la sortie d'un album : la version est figée, et la liste des titres dit ce qu'elle contient.

## En pratique

```bash
git tag v2.1.0
git push origin v2.1.0
```

## Pièges courants

- Une release ne se modifie pas : une correction donne une nouvelle version.
- Le tag Git n'est qu'un marqueur ; la release publie aussi des notes et des fichiers.

## À retenir

- Une release est une version figée, étiquetée et publiée.
- Avec le versionnage sémantique, une version majeure signale une rupture de compatibilité.
