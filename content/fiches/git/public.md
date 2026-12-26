---
mot: "PUBLIC"
titre: "Dépôt public"
niveau: 1
voir_aussi: ["PRIVE", "VISIBILITE", "OPENSOURCE"]
docs:
  - titre: "Documentation GitLab – Dépôt public"
    url: https://docs.gitlab.com/user/public_access/
defis:
  - affirmation: "Tout le monde peut pousser dans un dépôt public."
    reponse: faux
    explication: "L'écriture reste réservée."
    phrase: "Publier un mot de passe dans un dépôt public."
  - affirmation: "Un fork permet de proposer des changements."
    reponse: vrai
    explication: "Public : tout le monde lit."
    phrase: "Public : tout le monde lit."
---

## Définition

Un dépôt **public** peut être **lu et cloné par tout internet**.

## Analogie

Une affiche dans la rue : tout le monde la voit.

## En pratique

```bash
gh repo create demo --public
gh repo view ada/demo
```

## Pièges courants

- Publier un mot de passe dans un dépôt public.
- Penser que public veut dire modifiable par tous.

## À retenir

- Public : tout le monde lit.
- Seules les personnes autorisées écrivent.
