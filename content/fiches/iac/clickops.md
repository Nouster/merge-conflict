---
mot: CLICKOPS
titre: ClickOps
niveau: 1
voir_aussi: [TRACABLE, SNOWFLAKE, ARTISANAL]
docs:
  - titre: AWS – Qu'est-ce que l'infrastructure en tant que code
    url: https://aws.amazon.com/what-is/iac/
defis:
  - affirmation: "Le ClickOps est une méthode recommandée pour la production."
    reponse: faux
    explication: "C'est le défaut que l'IaC corrige."
    phrase: "Corriger en urgence dans la console et oublier de reporter le changement dans le code."
  - affirmation: "Cliquer dans la console pour explorer un service est utile, tant qu'on code le résultat."
    reponse: vrai
    explication: "Pour apprendre, pas pour produire."
    phrase: "On peut cliquer pour apprendre, puis coder le résultat."
---

## Définition

Le **ClickOps**, c'est gérer son infrastructure **en cliquant** dans la console web du fournisseur. C'est rapide la première fois, mais impossible à relire, à refaire à l'identique ou à tracer.

## Analogie

Monter un meuble sans notice : ça tient, mais personne ne saura refaire le même.

## En pratique

```bash
# Après une exploration à la souris, ramener la ressource dans le code
terraform import aws_s3_bucket.logs logs-exemple
```

## Pièges courants

- Corriger en urgence dans la console et oublier de reporter le changement dans le code.
- Laisser tout le monde cliquer en production : plus personne ne sait qui a fait quoi.

## À retenir

- Le ClickOps n'est ni relisible ni reproductible.
- On peut cliquer pour apprendre, puis coder le résultat.
