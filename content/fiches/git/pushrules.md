---
mot: "PUSHRULES"
titre: "Règles de push"
niveau: 2
voir_aussi: [PROTECTED, RULESET]
docs:
  - titre: "Documentation GitLab – Règles de push"
    url: https://docs.gitlab.com/user/project/repository/push_rules/
defis:
  - affirmation: "`git push --no-verify` contourne les règles du serveur."
    reponse: faux
    explication: "Il ne saute que les hooks locaux."
    phrase: "Croire qu'un hook local les remplace."
  - affirmation: "Elles peuvent imposer un format de message."
    reponse: vrai
    explication: "Elles s'appliquent côté serveur."
    phrase: "Elles s'appliquent côté serveur."
---

## Définition

Les **push rules** de GitLab **refusent un envoi** selon son message, son auteur ou ses fichiers.

## Analogie

Le contrôle à l'entrée de l'entrepôt.

## En pratique

```bash
git push origin idee
```

## Pièges courants

- Croire qu'un hook local les remplace.
- Écrire une expression trop stricte.

## À retenir

- Elles s'appliquent côté serveur.
- Un envoi refusé n'arrive pas.
