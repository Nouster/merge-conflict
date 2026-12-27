---
mot: PRIVACY
titre: "Vie privée"
niveau: 1
voir_aussi: [DATA, RGPD, CONSENT]
docs:
  - titre: CNIL – Les grands principes de la protection des données
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
  - titre: CNIL – Le RGPD
    url: https://www.cnil.fr/fr/reglement-europeen-protection-donnees
defis:
  - affirmation: "Une entreprise peut utiliser vos données pour n'importe quel but."
    reponse: faux
    explication: "La finalité doit être définie et respectée."
    phrase: "Chacun garde des droits sur ses données."
  - affirmation: "Le RGPD impose la protection des données dès la conception."
    reponse: vrai
    explication: "C'est le « privacy by design »."
    phrase: "La vie privée se prévoit dès la conception."
---

## Définition

La **privacy** (vie privée) est le **droit de maîtriser les informations qui vous concernent** : qui les collecte, pourquoi et combien de temps.

## Analogie

Les rideaux : on choisit ce que les passants voient.

## En pratique

```yaml
traitement:
  finalite: livraison
  donnees: [nom, adresse]
  conservation: 3 ans
```

## Pièges courants

- Croire que « rien à cacher » dispense de se protéger.
- Réutiliser des données pour un autre but sans en informer les personnes.

## À retenir

- Chacun garde des droits sur ses données.
- La vie privée se prévoit dès la conception.
