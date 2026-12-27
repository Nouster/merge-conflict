---
mot: FETCH
titre: "git fetch"
niveau: 1
voir_aussi: [SMOKE, WRAPPER, COMPILE]
docs:
  - titre: "Documentation Git – git fetch"
    url: https://git-scm.com/docs/git-fetch
defis:
  - affirmation: "`git fetch` ne modifie pas les fichiers de travail."
    reponse: vrai
    explication: "On regarde avant de fusionner."
    phrase: "Télécharge sans toucher au travail."
  - affirmation: "`git fetch` met à jour la branche courante."
    reponse: faux
    explication: "Un clone superficiel en CI n'a pas tout l'historique."
    phrase: "`fetch` ne met pas à jour sa branche : il faut fusionner ensuite."
---

## Définition

**git fetch** télécharge les nouveautés du dépôt distant sans modifier ses fichiers. On regarde avant de fusionner.

## Analogie

Relever le courrier sans encore le traiter.

## En pratique

```bash
git fetch origin
git log HEAD..origin/main --oneline
```

## Pièges courants

- `fetch` ne met pas à jour sa branche : il faut fusionner ensuite.
- Un clone superficiel en CI n'a pas tout l'historique.

## À retenir

- Télécharge sans toucher au travail.
- `pull` = fetch puis merge.
