---
mot: CHECKOV
titre: Checkov
niveau: 3
voir_aussi: [POLICY, TFLINT, CONFORMITE]
docs:
  - titre: Documentation de Checkov
    url: https://www.checkov.io/1.Welcome/What%20is%20Checkov.html
defis:
  - affirmation: "Checkov a besoin d'un compte cloud pour analyser le code."
    reponse: faux
    explication: "Il lit les fichiers."
    phrase: "Ignorer des règles en masse pour faire passer la CI."
  - affirmation: "Checkov peut ignorer une règle sur une ressource, avec une justification écrite."
    reponse: vrai
    explication: "Un commentaire dans le code."
    phrase: "Une exception s'écrit dans le code, avec sa justification."
---

## Définition

**Checkov** est un **scanner** d'analyse statique qui cherche des erreurs de sécurité et de conformité dans le code d'infrastructure : bucket public, disque non chiffré, port 22 ouvert à tous. Il connaît plus d'un millier de règles toutes prêtes.

## Analogie

Un contrôle technique automobile : une longue liste de points vérifiés à chaque passage.

## En pratique

```bash
checkov -d . --framework terraform --compact
checkov -f plan.json --check CKV_AWS_20,CKV_AWS_19
```

## Pièges courants

- Ignorer des règles en masse pour faire passer la CI.
- Croire qu'aucune alerte veut dire sûr : les règles ne couvrent pas tout.

## À retenir

- Checkov cherche les erreurs de sécurité dans le code d'infrastructure.
- Une exception s'écrit dans le code, avec sa justification.
