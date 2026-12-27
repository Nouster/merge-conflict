---
mot: "PAGER"
titre: "Pager"
niveau: 2
voir_aussi: [TERMINAL, FORMAT]
docs:
  - titre: "Documentation Git – Pager"
    url: https://git-scm.com/docs/git
defis:
  - affirmation: "Quand `git log` attend, il faut fermer le terminal."
    reponse: faux
    explication: "La touche `q` suffit."
    phrase: "Croire le terminal bloqué alors que `less` attend `q`."
  - affirmation: "Git utilise souvent `less`."
    reponse: vrai
    explication: "`q` quitte."
    phrase: "`q` quitte."
---

## Définition

Le **pager** affiche une longue sortie **page par page**.

## Analogie

Tourner les pages au lieu de dérouler un rouleau.

## En pratique

```bash
git --no-pager log -3
git config --global core.pager "less -F"
```

## Pièges courants

- Croire le terminal bloqué alors que `less` attend `q`.
- Lancer un pager dans un script.

## À retenir

- `q` quitte.
- `--no-pager` le désactive.
