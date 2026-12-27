---
mot: "LOGS"
titre: "Journaux d'exécution"
niveau: 2
voir_aussi: [RERUN, CHECKS]
docs:
  - titre: "Documentation GitHub – Journaux d'exécution"
    url: https://cli.github.com/manual/gh_run_view
defis:
  - affirmation: "Les secrets connus apparaissent en clair dans les logs."
    reponse: faux
    explication: "Ils sont masqués."
    phrase: "Ne lire que la dernière ligne."
  - affirmation: "Ils sont conservés un temps limité."
    reponse: vrai
    explication: "`--log-failed` va à l'essentiel."
    phrase: "`--log-failed` va à l'essentiel."
---

## Définition

Les **logs** sont le **détail écrit** de ce qu'un job a fait.

## Analogie

La boîte noire du vol.

## En pratique

```bash
gh run view 123 --log
gh run view 123 --log-failed
```

## Pièges courants

- Ne lire que la dernière ligne.
- Afficher un secret dans la sortie.

## À retenir

- `--log-failed` va à l'essentiel.
- Les logs expliquent un échec.
