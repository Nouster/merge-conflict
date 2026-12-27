---
mot: "EXPORT"
titre: "Exporter"
niveau: 2
voir_aussi: [IMPORT, ENV]
docs:
  - titre: "Documentation Git – Exporter"
    url: https://git-scm.com/docs/git-fast-export
defis:
  - affirmation: "Une variable non exportée est vue par tous les programmes."
    reponse: faux
    explication: "Elle reste dans le shell."
    phrase: "Exporter un secret dans un fichier partagé."
  - affirmation: "Un historique peut s'exporter."
    reponse: vrai
    explication: "`export` rend une variable visible des sous-processus."
    phrase: "`export` rend une variable visible des sous-processus."
---

## Définition

**Exporter**, c'est **sortir une donnée** vers un autre programme ou un autre outil.

## Analogie

Mettre ses affaires en carton pour un autre logement.

## En pratique

```bash
export GH_TOKEN="$MON_JETON"
git fast-export --all > depot.dump
```

## Pièges courants

- Exporter un secret dans un fichier partagé.
- Oublier qu'une variable exportée se transmet aux programmes lancés.

## À retenir

- `export` rend une variable visible des sous-processus.
- `git fast-export` produit un flux.
