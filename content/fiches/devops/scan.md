---
mot: SCAN
titre: "Analyse de failles"
niveau: 2
voir_aussi: [PROVISION, ARGOCD, PROGRESSIVE]
docs:
  - titre: "trivy.dev – Analyse de failles"
    url: https://trivy.dev/latest/docs/
defis:
  - affirmation: "Un scan d'image se refait régulièrement."
    reponse: vrai
    explication: "Un **scan** examine une image ou du code pour repérer des failles connues."
    phrase: "Cherche des failles."
  - affirmation: "Un scan détecte toutes les erreurs de logique."
    reponse: faux
    explication: "Trop d'alertes non triées finissent ignorées."
    phrase: "Un scan n'est pas un audit complet : il rate la logique fautive."
---

## Définition

Un **scan** examine une image ou du code pour repérer des failles connues.

## Analogie

Le passage au portique.

## En pratique

```bash
trivy image --severity HIGH,CRITICAL app:1.4
```

## Pièges courants

- Un scan n'est pas un audit complet : il rate la logique fautive.
- Trop d'alertes non triées finissent ignorées.

## À retenir

- Cherche des failles.
- À refaire souvent.
