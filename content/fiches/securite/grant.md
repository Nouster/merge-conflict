---
mot: GRANT
titre: GRANT (accorder un droit)
niveau: 2
voir_aussi: [REVOKE, LEAST, OAUTH]
docs:
  - titre: OWASP – Database Security
    url: https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html
defis:
  - affirmation: "GRANT ALL est le bon réglage pour le compte d'une application."
    reponse: faux
    explication: "Il donne bien plus que nécessaire."
    phrase: "On n'accorde que les droits utiles."
  - affirmation: "REVOKE retire un droit accordé par GRANT."
    reponse: vrai
    explication: "Les deux ordres sont opposés."
    phrase: "GRANT accorde, REVOKE retire."
---

## Définition

**GRANT** est l'ordre SQL qui **accorde un droit** sur un objet. En OAuth, le mot désigne aussi l'autorisation qu'un client échange contre un jeton.

## Analogie

Remettre une clé précise, pour une pièce précise, plutôt que le trousseau entier.

## En pratique

```text
GRANT SELECT, INSERT ON factures TO app_facturation;
REVOKE INSERT ON factures FROM app_facturation;
```

## Pièges courants

- Faire tourner l'application avec le compte administrateur de la base.
- Accorder à `PUBLIC` sans le vouloir.

## À retenir

- On n'accorde que les droits utiles.
- GRANT accorde, REVOKE retire.
- Accorder le minimum.
- Tout droit accordé doit pouvoir être retiré.
