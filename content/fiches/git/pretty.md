---
mot: "PRETTY"
titre: "Format --pretty"
niveau: 3
voir_aussi: [ABBREV, NAME]
docs:
  - titre: "Documentation Git – Format --pretty"
    url: https://git-scm.com/docs/git-pretty-formats
defis:
  - affirmation: "`--pretty` modifie les messages enregistrés."
    reponse: faux
    explication: "Il ne change que l'affichage."
    phrase: "Découper la sortie par défaut."
  - affirmation: "`%h` abrège l'empreinte."
    reponse: vrai
    explication: "Des formats prêts existent."
    phrase: "Des formats prêts existent."
---

## Définition

**`--pretty`** choisit le **gabarit d'affichage** des commits.

## Analogie

Choisir la mise en page d'un relevé.

## En pratique

```bash
git log --pretty=format:"%h %an %s"
```

## Pièges courants

- Découper la sortie par défaut.
- Choisir un séparateur présent dans les messages.

## À retenir

- Des formats prêts existent.
- On peut nommer les siens.
