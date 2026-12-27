---
mot: "THIN"
titre: "Paquet thin"
niveau: 3
voir_aussi: [BUNDLEURI, DELTA]
docs:
  - titre: "Documentation Git – Paquet thin"
    url: https://git-scm.com/docs/pack-objects
defis:
  - affirmation: "Un paquet thin se suffit à lui-même."
    reponse: faux
    explication: "Il dépend d'objets déjà là."
    phrase: "Vouloir l'utiliser seul sur disque."
  - affirmation: "`index-pack --fix-thin` le complète."
    reponse: vrai
    explication: "Il est plus petit à transférer."
    phrase: "Il est plus petit à transférer."
---

## Définition

Un paquet **thin** contient des **deltas sur des objets absents** du paquet.

## Analogie

Un envoi de pièces qui suppose qu'on a déjà le châssis.

## En pratique

```bash
git push --thin origin main
```

## Pièges courants

- Vouloir l'utiliser seul sur disque.
- Le confondre avec un clone superficiel.

## À retenir

- Il est plus petit à transférer.
- Il est complété à la réception.
