---
mot: STRANGLE
titre: Strangler Fig (étrangler l'ancien système)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Strangler Fig (étrangler l'ancien système)
  url: https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig
defis:
- affirmation: Une migration progressive permet de livrer le nouveau système fonction par fonction.
  reponse: vrai
  explication: Une façade oriente les appels.
  phrase: Une façade oriente les appels.
- affirmation: Il faut tout réécrire avant la première mise en production.
  reponse: faux
  explication: Migrer et livrer une fonction à la fois.
  phrase: 'Tout réécrire avant de mettre en production : migrer et livrer une fonction à la fois.'
---

## Définition

Cette démarche **remplace un ancien système morceau par morceau, en redirigeant les appels vers le nouveau**. On évite le risque d'une réécriture complète livrée d'un coup.

## Analogie

Rénover une maison pièce par pièce tout en continuant d'y habiter.

## En pratique

```text
requête -> façade
/factures -> nouveau service   # déjà migré
/clients  -> ancien système
/stocks   -> ancien système
```

## Pièges courants

- Tout réécrire avant de mettre en production : migrer et livrer une fonction à la fois.
- Garder l'ancien code après la bascule : le supprimer une fois la fonction migrée.

## À retenir

- Une façade oriente les appels.
- L'ancien système disparaît progressivement.
