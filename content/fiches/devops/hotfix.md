---
mot: HOTFIX
titre: "Hotfix"
niveau: 1
voir_aussi: [REMOTE, STOP, DNS]
docs:
  - titre: "Documentation Git – Hotfix"
    url: https://git-scm.com/docs/gitworkflows
defis:
  - affirmation: "Un hotfix doit être reporté sur la branche de développement."
    reponse: vrai
    explication: "Il reste le plus petit possible."
    phrase: "Part de la production."
  - affirmation: "Un hotfix peut être oublié une fois en production."
    reponse: faux
    explication: "Un hotfix sans test peut aggraver la panne."
    phrase: "Il ne s'oublie pas après la livraison : il faut le reporter sur la branche de développement."
---

## Définition

Un **hotfix** est un correctif urgent parti de la version en production. Il reste le plus petit possible.

## Analogie

La rustine posée sur la route sans refaire la chaussée.

## En pratique

```bash
git switch -c hotfix/paiement main
```

## Pièges courants

- Il ne s'oublie pas après la livraison : il faut le reporter sur la branche de développement.
- Un hotfix sans test peut aggraver la panne.

## À retenir

- Part de la production.
- Petit et reporté.
