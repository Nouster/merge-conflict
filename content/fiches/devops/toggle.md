---
mot: TOGGLE
titre: "Feature toggle"
niveau: 3
voir_aussi: [ADMIN, LOGS, ROTATE]
docs:
  - titre: "martinfowler.com – Feature toggle"
    url: https://martinfowler.com/articles/feature-toggles.html
defis:
  - affirmation: "Un toggle doit être retiré une fois inutile."
    reponse: vrai
    explication: "Un **toggle** active ou coupe une fonctionnalité sans redéployer."
    phrase: "Activer à la demande."
  - affirmation: "Un toggle ne coûte aucun test."
    reponse: faux
    explication: "Les vieux interrupteurs oubliés créent de la dette."
    phrase: "Un toggle n'est pas gratuit : deux chemins sont à tester."
---

## Définition

Un **toggle** active ou coupe une fonctionnalité sans redéployer.

## Analogie

Un interrupteur.

## En pratique

```javascript
if (flags.newCheckout) renderNew(); else renderOld();
```

## Pièges courants

- Un toggle n'est pas gratuit : deux chemins sont à tester.
- Les vieux interrupteurs oubliés créent de la dette.

## À retenir

- Activer à la demande.
- Retirer ensuite.
