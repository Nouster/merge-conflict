---
mot: "TOPO"
titre: "Ordre topologique"
niveau: 3
voir_aussi: [WALK, REVERSE]
docs:
  - titre: "Documentation Git – Ordre topologique"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "L'ordre topologique trie par auteur."
    reponse: faux
    explication: "Il suit le graphe."
    phrase: "Déduire les dates de l'ordre affiché."
  - affirmation: "`--date-order` est une autre option."
    reponse: vrai
    explication: "Aucun parent avant ses enfants."
    phrase: "Aucun parent avant ses enfants."
---

## Définition

**`--topo-order`** affiche les commits **sans entremêler les lignées**.

## Analogie

Raconter une histoire branche par branche.

## En pratique

```bash
git log --topo-order --graph --oneline
```

## Pièges courants

- Déduire les dates de l'ordre affiché.
- Croire l'ordre par défaut identique.

## À retenir

- Aucun parent avant ses enfants.
- Les branches restent groupées.
