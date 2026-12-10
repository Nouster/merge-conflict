---
mot: GOUVERNANCE
titre: Gouvernance du cloud
niveau: 3
voir_aussi: [POLICY, FINOPS, CONFORMITE]
docs:
  - titre: "AWS – Cadre d'adoption du cloud : gouvernance"
    url: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/governance-perspective.html
defis:
  - affirmation: "La gouvernance se fait une fois par an, lors d'un audit."
    reponse: faux
    explication: "Elle s'applique en continu."
    phrase: "Écrire des règles que personne ne peut respecter : les équipes les contournent."
  - affirmation: "Avec l'IaC, la gouvernance s'écrit en code : règles, droits, budgets."
    reponse: vrai
    explication: "Appliquée à chaque changement."
    phrase: "Avec l'IaC, elle s'écrit en code."
---

## Définition

La **gouvernance** du cloud, ce sont les **règles, droits et budgets** qui encadrent tout ce qu'une organisation crée : qui peut faire quoi, où, à quel coût, avec quelles étiquettes. Avec l'IaC, elle s'écrit **en code** et s'applique à chaque changement.

## Analogie

Le code de la route : il ne conduit pas à ta place, mais il fixe les limites pour tout le monde.

## En pratique

```bash
# Garde-fous vérifiés à chaque pull request
checkov -d . --compact
infracost diff --path plan.json
conftest test --policy regles/ plan.json
```

## Pièges courants

- Écrire des règles que personne ne peut respecter : les équipes les contournent.
- Garder les règles dans un document que personne ne lit.

## À retenir

- La gouvernance encadre droits, coûts et règles.
- Avec l'IaC, elle s'écrit en code.
