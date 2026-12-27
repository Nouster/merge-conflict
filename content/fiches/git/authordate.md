---
mot: "AUTHORDATE"
titre: "Date d'auteur"
niveau: 3
voir_aussi: [TOPO, REWRITE]
docs:
  - titre: "Documentation Git – Date d'auteur"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "La date d'auteur change à chaque rebase."
    reponse: faux
    explication: "Elle est conservée."
    phrase: "Trier un historique rebasé sur la mauvaise date."
  - affirmation: "`--author-date-order` trie sur elle."
    reponse: vrai
    explication: "Un rebase la conserve."
    phrase: "Un rebase la conserve."
---

## Définition

La **date d'auteur** est celle de l'**écriture initiale**, distincte de la date de validation.

## Analogie

La date de rédaction d'une lettre, pas celle du cachet.

## En pratique

```bash
git log --format="%aI %cI" -3
```

## Pièges courants

- Trier un historique rebasé sur la mauvaise date.
- Croire ces dates infalsifiables.

## À retenir

- Un rebase la conserve.
- La date de validation change.
