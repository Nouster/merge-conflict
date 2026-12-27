---
mot: PUSH
titre: "Push"
niveau: 3
voir_aussi: [PULL, ARRAY, PIPELINE, EVENT]
docs:
  - titre: "GitHub Actions – Events that trigger workflows"
    url: https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows
defis:
  - affirmation: "La méthode `push` d'un tableau modifie le tableau d'origine."
    reponse: vrai
    explication: "Elle ne crée pas de copie."
    phrase: "La méthode de tableau modifie l'original."
  - affirmation: "En JavaScript, `push` renvoie le tableau complété."
    reponse: faux
    explication: "Elle renvoie la nouvelle longueur."
    phrase: "Attendre d'un `push` JavaScript qu'il renvoie le tableau."
---

## Définition

**push** signifie **envoyer ou ajouter au bout**. Git envoie ainsi des commits au dépôt distant, ce qui peut déclencher la CI, et un tableau reçoit un nouvel élément.

## Analogie

Poser une assiette sur la pile, ou déposer un colis au guichet.

## En pratique

```yaml
# lance les tests à chaque envoi sur main
on:
  push:
    branches: [main]
```

## Pièges courants

- Forcer un envoi et écraser le travail des autres.
- Attendre d'un `push` JavaScript qu'il renvoie le tableau.

## À retenir

- Un envoi Git va du local vers le distant.
- La méthode de tableau modifie l'original.
