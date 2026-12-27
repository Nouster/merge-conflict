---
mot: "CORE"
titre: "Section core"
niveau: 3
voir_aussi: [PROXY, HELPER]
docs:
  - titre: "Documentation Git – Section core"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "La section `core` n'existe qu'au niveau système."
    reponse: faux
    explication: "Elle peut être locale."
    phrase: "Changer un réglage global pour un besoin local."
  - affirmation: "`core.hooksPath` déplace les hooks."
    reponse: vrai
    explication: "`core.editor` choisit l'éditeur."
    phrase: "`core.editor` choisit l'éditeur."
---

## Définition

La section **`core`** regroupe les **réglages fondamentaux** : éditeur, pager, fins de ligne.

## Analogie

Le tableau électrique de la maison.

## En pratique

```bash
git config --get-regexp "^core\\."
```

## Pièges courants

- Changer un réglage global pour un besoin local.
- Copier une configuration sans la comprendre.

## À retenir

- `core.editor` choisit l'éditeur.
- Elle existe à chaque niveau de configuration.
