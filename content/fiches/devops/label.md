---
mot: LABEL
titre: "Label"
niveau: 1
voir_aussi: ["NULL", TOKEN, BOOLEAN]
docs:
  - titre: "GitHub Docs – Label"
    url: https://docs.github.com/en/actions/concepts/runners/self-hosted-runners
defis:
  - affirmation: "`runs-on` avec plusieurs labels les exige tous."
    reponse: vrai
    explication: "On filtre ensuite avec lui."
    phrase: "Étiquette de tri."
  - affirmation: "Il suffit qu'un runner porte un seul des labels demandés."
    reponse: faux
    explication: "Des labels sans convention deviennent inutiles."
    phrase: "Plusieurs labels dans `runs-on` s'additionnent : le runner doit tous les porter."
---

## Définition

Un **label** est une étiquette qui classe un objet ou cible une machine. On filtre ensuite avec lui.

## Analogie

La pastille de couleur sur un dossier.

## En pratique

```yaml
runs-on: [self-hosted, gpu]   # deux labels requis
```

## Pièges courants

- Plusieurs labels dans `runs-on` s'additionnent : le runner doit tous les porter.
- Des labels sans convention deviennent inutiles.

## À retenir

- Étiquette de tri.
- Il peut cibler un runner.
