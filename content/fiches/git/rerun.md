---
mot: "RERUN"
titre: "Relancer"
niveau: 2
voir_aussi: [LOGS, CHECKS]
docs:
  - titre: "Documentation GitHub – Relancer"
    url: https://cli.github.com/manual/gh_run_rerun
defis:
  - affirmation: "Relancer utilise le dernier commit de la branche."
    reponse: faux
    explication: "Le run garde son commit."
    phrase: "Relancer jusqu'à ce que ça passe sans chercher la cause."
  - affirmation: "Un test instable se corrige, il ne se relance pas."
    reponse: vrai
    explication: "`--failed` relance les échecs."
    phrase: "`--failed` relance les échecs."
---

## Définition

**Rerun** **relance** un workflow ou ses seuls jobs en échec.

## Analogie

Rejouer la scène ratée.

## En pratique

```bash
gh run rerun 123 --failed
gh run watch
```

## Pièges courants

- Relancer jusqu'à ce que ça passe sans chercher la cause.
- Relancer tout quand un job suffit.

## À retenir

- `--failed` relance les échecs.
- Le même commit est retesté.
