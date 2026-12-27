---
mot: FAIL
titre: "Échec rapide"
niveau: 3
voir_aussi: [STAGE, TIMEOUT, BASH]
docs:
  - titre: "GitHub Docs – Échec rapide"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations
defis:
  - affirmation: "Échouer tôt raccourcit le retour."
    reponse: vrai
    explication: "**Fail fast** arrête au premier échec pour répondre vite."
    phrase: "S'arrêter au premier défaut."
  - affirmation: "Arrêter au premier échec montre tous les défauts."
    reponse: faux
    explication: "Sans code de sortie non nul, rien n'échoue."
    phrase: "Arrêter tôt cache les autres échecs : parfois on veut tout voir."
---

## Définition

**Fail fast** arrête au premier échec pour répondre vite.

## Analogie

Le test qui sonne dès le premier défaut.

## En pratique

```yaml
strategy:
  fail-fast: true
  matrix:
    node: [20, 22]
```

## Pièges courants

- Arrêter tôt cache les autres échecs : parfois on veut tout voir.
- Sans code de sortie non nul, rien n'échoue.

## À retenir

- S'arrêter au premier défaut.
- Retour rapide.
