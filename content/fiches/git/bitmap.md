---
mot: "BITMAP"
titre: "Index bitmap"
niveau: 3
voir_aussi: [PACKFILE, DELTA]
docs:
  - titre: "Documentation Git – Index bitmap"
    url: https://git-scm.com/docs/pack-objects
defis:
  - affirmation: "Un bitmap compresse les fichiers de travail."
    reponse: faux
    explication: "Il sert à compter les objets."
    phrase: "En écrire sur un dépôt partiel sans vérifier."
  - affirmation: "Les serveurs s'en servent beaucoup."
    reponse: vrai
    explication: "Il accélère les clones."
    phrase: "Il accélère les clones."
---

## Définition

Un **bitmap** **précalcule quels objets** chaque commit atteint.

## Analogie

Un index au dos du livre.

## En pratique

```bash
git repack -a -d --write-bitmap-index
```

## Pièges courants

- En écrire sur un dépôt partiel sans vérifier.
- Ne jamais refaire le paquet.

## À retenir

- Il accélère les clones.
- Il accompagne un paquet.
