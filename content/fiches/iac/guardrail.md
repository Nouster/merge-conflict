---
mot: GUARDRAIL
titre: Guardrail
niveau: 3
voir_aussi: [APPROBATION, STS]
docs:
  - titre: "AWS Control Tower – Contrôles"
    url: https://docs.aws.amazon.com/controltower/latest/controlreference/controls.html
defis:
  - affirmation: "Tous les guardrails bloquent les actions avant qu'elles aient lieu."
    reponse: faux
    explication: "Certains sont détectifs : ils signalent seulement l'écart."
    phrase: "Un contrôle détectif n'empêche rien."
  - affirmation: "Un guardrail préventif peut reposer sur une SCP."
    reponse: vrai
    explication: "La SCP interdit l'action aux comptes concernés."
    phrase: "Le préventif bloque, souvent via une SCP."
---

## Définition

Un **guardrail** est un **garde-fou** posé sur les comptes d'une organisation : il empêche ou signale ce qui sort des règles. AWS Control Tower parle désormais de « contrôles ».

## Analogie

La glissière d'une route : on roule librement, mais pas dans le ravin.

## En pratique

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Deny",
    "Action": "cloudtrail:StopLogging",
    "Resource": "*"
  }]
}
```

## Pièges courants

- Confondre préventif et détectif.
- Croire qu'un garde-fou donne des droits : il ne fait que les limiter.

## À retenir

- Un contrôle détectif n'empêche rien.
- Le préventif bloque, souvent via une SCP.
