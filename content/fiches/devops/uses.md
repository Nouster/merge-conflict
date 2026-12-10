---
mot: USES
titre: uses (action réutilisable)
niveau: 1
voir_aussi: [ETAPE, SETUPJAVA, ACTIONS]
docs:
  - titre: "GitHub Docs – Workflow syntax : jobs.<job_id>.steps[*].uses"
    url: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsuses
defis:
  - affirmation: "`uses:` et `run:` s'écrivent ensemble dans la même étape."
    reponse: faux
    explication: "Une étape fait l'un ou l'autre."
    phrase: "Mettre `uses:` et `run:` dans la même étape : une étape fait l'un ou l'autre."
  - affirmation: "On épingle une action sur une version, comme `@v4`."
    reponse: vrai
    explication: "Sinon une mise à jour peut tout casser."
    phrase: "On épingle une action sur une version, comme `@v4`."
---

## Définition

`uses:` fait appel à une **action toute faite**, publiée par GitHub ou par la communauté, au lieu d'écrire soi-même les commandes. `actions/checkout@v4` récupère le code du dépôt sur la machine du job.

## Analogie

Prendre une brique LEGO déjà montée plutôt que de la refaire pièce par pièce.

## En pratique

```yaml
steps:
  - uses: actions/checkout@v4      # récupère le code
  - run: ls                        # commande écrite à la main
```

## Pièges courants

- Oublier `actions/checkout` : le job tourne sur une machine vide, sans le code.
- Mettre `uses:` et `run:` dans la même étape : une étape fait l'un ou l'autre.

## À retenir

- `uses:` appelle une action publiée ; `run:` lance une commande.
- On épingle une action sur une version, comme `@v4`.
