---
mot: POLICY
titre: Policy as code
niveau: 3
voir_aussi: [OPA, SENTINEL, CONFORMITE]
docs:
  - titre: HashiCorp – Policy as code
    url: https://developer.hashicorp.com/sentinel/docs/concepts/policy-as-code
defis:
  - affirmation: "Les règles de conformité doivent rester dans un document Word."
    reponse: faux
    explication: "On les écrit et teste comme du code."
    phrase: "Écrire des règles trop strictes sans exception possible : les équipes les contournent."
  - affirmation: "Une règle en code bloque l'erreur avant le déploiement."
    reponse: vrai
    explication: "Plutôt qu'à l'audit."
    phrase: "Elles bloquent l'erreur avant le déploiement."
---

## Définition

Le **policy as code** consiste à écrire les règles de l'entreprise (« aucun bucket public », « toujours des tags », « pas de machine hors Europe ») **comme du code** : versionnées, relues, testées et appliquées automatiquement dans la CI, avant tout déploiement.

## Analogie

Un portique de sécurité automatique au lieu d'un règlement affiché au mur.

## En pratique

```bash
# La même règle, appliquée à chaque pull request
conftest test --policy regles/ plan.json || exit 1
```

## Pièges courants

- Écrire des règles trop strictes sans exception possible : les équipes les contournent.
- Ne pas tester les règles elles-mêmes.

## À retenir

- Les règles de l'entreprise s'écrivent comme du code.
- Elles bloquent l'erreur avant le déploiement.
