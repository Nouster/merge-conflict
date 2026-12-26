---
mot: "TARGET"
titre: "Branche cible"
niveau: 2
voir_aussi: [TRAIN, APPROVER]
docs:
  - titre: "Documentation GitLab – Branche cible"
    url: https://docs.gitlab.com/user/project/merge_requests/
defis:
  - affirmation: "La cible est la branche qui contient les nouveautés."
    reponse: faux
    explication: "C'est la branche source qui les contient."
    phrase: "Viser `main` quand l'équipe intègre sur `develop`."
  - affirmation: "La demande compare la source à la cible."
    reponse: vrai
    explication: "C'est la branche d'arrivée."
    phrase: "C'est la branche d'arrivée."
---

## Définition

La **branche cible** est celle qui **recevra** les changements d'une demande de fusion.

## Analogie

La destination écrite sur le colis.

## En pratique

```bash
gh pr create --base develop
```

## Pièges courants

- Viser `main` quand l'équipe intègre sur `develop`.
- Inverser source et cible.

## À retenir

- C'est la branche d'arrivée.
- La cible peut être changée.
