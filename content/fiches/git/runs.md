---
mot: "RUNS"
titre: "Clé runs"
niveau: 2
voir_aussi: [PORTS, ENV]
docs:
  - titre: "Documentation GitHub – Clé runs"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax
defis:
  - affirmation: "`runs` sert à écrire les commandes d'un workflow."
    reponse: faux
    explication: "C'est `run`."
    phrase: "Confondre `runs` d'une action et `run` d'une étape."
  - affirmation: "Une action composée enchaîne des étapes."
    reponse: vrai
    explication: "Elle indique le moteur."
    phrase: "Elle indique le moteur."
---

## Définition

La clé **`runs`** dit **comment exécuter** une action ; `runs-on` choisit la machine d'un job.

## Analogie

La notice de mise en route.

## En pratique

```bash
cat action.yml
```

## Pièges courants

- Confondre `runs` d'une action et `run` d'une étape.
- Oublier le `shell` dans une action composée.

## À retenir

- Elle indique le moteur.
- Node, Docker ou composite.
