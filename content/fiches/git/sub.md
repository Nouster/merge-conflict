---
mot: "SUB"
titre: "Préfixe « sub »"
niveau: 2
voir_aussi: [SPARSE, BARE]
docs:
  - titre: "Documentation Git – Préfixe « sub »"
    url: https://git-scm.com/docs/git-submodule
defis:
  - affirmation: "Un sous-module suit toujours la dernière version tout seul."
    reponse: faux
    explication: "Il reste sur le commit enregistré."
    phrase: "Cloner sans initialiser les sous-modules."
  - affirmation: "Un sous-module est un dépôt dans un dépôt."
    reponse: vrai
    explication: "Un sous-module vise un commit précis."
    phrase: "Un sous-module vise un commit précis."
---

## Définition

**Sub** désigne ce qui est **à l'intérieur** d'un autre : sous-module ou sous-arbre.

## Analogie

Un tiroir dans le tiroir.

## En pratique

```bash
git submodule add https://github.com/git/git libs/git
git submodule update --init
```

## Pièges courants

- Cloner sans initialiser les sous-modules.
- Oublier que le commit du sous-module est figé.

## À retenir

- Un sous-module vise un commit précis.
- `--init` le remplit après un clone.
