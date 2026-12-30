---
mot: "CODE"
titre: "Code et propriétaires"
niveau: 3
voir_aussi: [SIGNATURE, NAME]
docs:
  - titre: "Documentation GitHub – Code et propriétaires"
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
defis:
  - affirmation: "La première règle de CODEOWNERS l'emporte."
    reponse: faux
    explication: "C'est la dernière."
    phrase: "Désigner une personne partie de l'équipe."
  - affirmation: "`git log -L` suit un bout de code."
    reponse: vrai
    explication: "La dernière règle correspondante s'applique."
    phrase: "La dernière règle correspondante s'applique."
---

## Définition

Le **code** a des **responsables** : `CODEOWNERS` associe des chemins à des relecteurs.

## Analogie

Le nom du référent sur chaque porte.

## En pratique

```bash
cat .github/CODEOWNERS
```

## Pièges courants

- Désigner une personne partie de l'équipe.
- Oublier que la dernière règle gagne.

## À retenir

- La dernière règle correspondante s'applique.
- Une protection peut exiger leur accord.
