---
mot: "PROTECTED"
titre: "Branche protégée"
niveau: 2
voir_aussi: [STRICT, RULESET]
docs:
  - titre: "Documentation GitLab – Branche protégée"
    url: https://docs.gitlab.com/user/project/repository/branches/protected/
defis:
  - affirmation: "Une branche protégée est en lecture seule pour toujours."
    reponse: faux
    explication: "Elle évolue par les voies permises."
    phrase: "Se protéger de tout sauf des administrateurs."
  - affirmation: "La fusion peut exiger une relecture."
    reponse: vrai
    explication: "Des règles la défendent."
    phrase: "Des règles la défendent."
---

## Définition

Une branche **protégée** obéit à des **règles** : qui pousse, qui fusionne, quelles vérifications.

## Analogie

Une salle à accès contrôlé.

## En pratique

```bash
gh ruleset check main
```

## Pièges courants

- Se protéger de tout sauf des administrateurs.
- Laisser les push forcés ouverts.

## À retenir

- Des règles la défendent.
- La suppression peut être interdite.
