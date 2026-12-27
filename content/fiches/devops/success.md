---
mot: SUCCESS
titre: "Condition success"
niveau: 1
voir_aussi: [BASH, DEBUG, INPUT]
docs:
  - titre: "GitHub Docs – Condition success"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/expressions
defis:
  - affirmation: "Une étape sans condition est sautée après un échec."
    reponse: vrai
    explication: "C'est la condition par défaut."
    phrase: "Vrai si tout va bien."
  - affirmation: "Toutes les étapes s'exécutent même après une erreur."
    reponse: faux
    explication: "Oublier la condition de branche déploie n'importe quoi."
    phrase: "Sans `if`, une étape est sautée après un échec : `always()` force son exécution."
---

## Définition

**success()** est vrai si les étapes précédentes ont réussi. C'est la condition par défaut.

## Analogie

Le feu vert qui suit un contrôle.

## En pratique

```yaml
- run: ./deploy.sh
  if: success() && github.ref == 'refs/heads/main'
```

## Pièges courants

- Sans `if`, une étape est sautée après un échec : `always()` force son exécution.
- Oublier la condition de branche déploie n'importe quoi.

## À retenir

- Vrai si tout va bien.
- Appliquée par défaut.
