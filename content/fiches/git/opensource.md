---
mot: "OPENSOURCE"
titre: "Open source"
niveau: 1
voir_aussi: ["LICENCE", "MIT", "PUBLIC"]
docs:
  - titre: "Documentation GitHub – Open source"
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
defis:
  - affirmation: "Un dépôt public est forcément open source."
    reponse: faux
    explication: "Il faut une licence."
    phrase: "Croire qu'un dépôt public sans licence est open source."
  - affirmation: "Git est lui-même un logiciel open source."
    reponse: vrai
    explication: "C'est la licence qui rend un code open source."
    phrase: "C'est la licence qui rend un code open source."
---

## Définition

Un logiciel **open source** a une **licence** qui permet à tous de **lire, modifier et redistribuer** le code.

## Analogie

Une recette publiée avec le droit de la changer et de la partager.

## En pratique

```bash
cat LICENSE
git clone https://github.com/git/git.git
```

## Pièges courants

- Croire qu'un dépôt public sans licence est open source.
- Oublier de vérifier la licence avant de réutiliser.

## À retenir

- C'est la licence qui rend un code open source.
- Public ne suffit pas.
