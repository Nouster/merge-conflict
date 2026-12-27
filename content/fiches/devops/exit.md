---
mot: EXIT
titre: "Code de sortie"
niveau: 1
voir_aussi: [QUEUE, STATUS, ACTIONS]
docs:
  - titre: "Manuel GNU – Code de sortie"
    url: https://www.gnu.org/software/bash/manual/
defis:
  - affirmation: "Un code de sortie différent de zéro signale un échec."
    reponse: vrai
    explication: "Zéro veut dire succès, tout le reste un échec."
    phrase: "0 = succès."
  - affirmation: "Sortir avec 0 après une erreur fait quand même échouer la CI."
    reponse: faux
    explication: "Dans un tube, seul le dernier code compte sans `pipefail`."
    phrase: "Un script qui cache une erreur puis sort avec 0 laisse la CI au vert."
---

## Définition

La commande **exit** termine un script avec un code. Zéro veut dire succès, tout le reste un échec.

## Analogie

Le pouce levé ou baissé à la fin d'une mission.

## En pratique

```bash
test -f app.jar || exit 1   # échoue si absent
```

## Pièges courants

- Un script qui cache une erreur puis sort avec 0 laisse la CI au vert.
- Dans un tube, seul le dernier code compte sans `pipefail`.

## À retenir

- 0 = succès.
- La CI lit ce code.
