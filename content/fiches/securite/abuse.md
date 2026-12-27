---
mot: ABUSE
titre: Cas d'abus
niveau: 3
voir_aussi: [ATTACKER, MITIGATION, STRIDE]
docs:
  - titre: OWASP – Abuse Case Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Abuse_Case_Cheat_Sheet.html
defis:
  - affirmation: "Les cas d'abus remplacent les récits utilisateurs."
    reponse: faux
    explication: "Ils les complètent."
    phrase: "Les cas d'abus complètent les récits utilisateurs."
  - affirmation: "Un cas d'abus peut devenir un test automatique."
    reponse: vrai
    explication: "On vérifie que l'abus échoue."
    phrase: "Un cas d'abus peut devenir un test automatique."
---

## Définition

Un **cas d'abus** décrit une fonction **du point de vue de l'attaquant** : « En tant que fraudeur, je veux réutiliser un code promo à l'infini ». Il **complète** les récits utilisateurs et se transforme en **test** qui vérifie que l'abus échoue.

## Analogie

Imaginer comment un enfant malin contournerait la règle avant de l'annoncer.

## En pratique

```yaml
cas_d_abus:
  qui: fraudeur
  veut: utiliser le code BIENVENUE sur 50 comptes jetables
  parade: un code par moyen de paiement et par appareil
  test: le deuxième usage du code renvoie 409
```

## Pièges courants

- N'écrire que les scénarios où tout le monde est honnête.
- Garder les cas d'abus dans un document que personne ne transforme en test.

## À retenir

- Les cas d'abus complètent les récits utilisateurs.
- Un cas d'abus peut devenir un test automatique.
