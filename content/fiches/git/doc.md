---
mot: "DOC"
titre: "Documentation"
niveau: 2
voir_aussi: [ENV, TEAM]
docs:
  - titre: "Documentation référence – Documentation"
    url: https://www.conventionalcommits.org/fr/v1.0.0/
defis:
  - affirmation: "Un commit `docs:` fait monter la version majeure."
    reponse: faux
    explication: "Il ne change pas l'API."
    phrase: "Changer le code sans mettre la doc à jour."
  - affirmation: "Le README est la porte d'entrée."
    reponse: vrai
    explication: "Elle vit avec le code."
    phrase: "Elle vit avec le code."
---

## Définition

**Doc** abrège **documentation** ; `docs:` annonce un commit qui ne touche qu'elle.

## Analogie

Le mode d'emploi rangé avec l'appareil.

## En pratique

```bash
git commit -m "docs: expliquer l'installation"
```

## Pièges courants

- Changer le code sans mettre la doc à jour.
- Écrire la doc dans un endroit introuvable.

## À retenir

- Elle vit avec le code.
- Le préfixe `docs:` la signale.
