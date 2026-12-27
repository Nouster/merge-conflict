---
mot: "FORMAT"
titre: "Mise en forme"
niveau: 2
voir_aussi: [STAT, PAGER]
docs:
  - titre: "Documentation Git – Mise en forme"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "`--format` réécrit les messages de commit."
    reponse: faux
    explication: "Il change seulement l'affichage."
    phrase: "Découper la sortie par défaut dans un script."
  - affirmation: "`--oneline` est un format prêt à l'emploi."
    reponse: vrai
    explication: "`%h` est l'empreinte courte."
    phrase: "`%h` est l'empreinte courte."
---

## Définition

**`--format`** choisit **quelles informations** afficher et dans quel ordre.

## Analogie

Un gabarit à remplir.

## En pratique

```bash
git log --format="%h %an %s" -5
```

## Pièges courants

- Découper la sortie par défaut dans un script.
- Oublier les guillemets.

## À retenir

- `%h` est l'empreinte courte.
- `%s` est le titre du message.
