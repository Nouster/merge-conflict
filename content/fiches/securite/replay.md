---
mot: REPLAY
titre: Attaque par rejeu
niveau: 2
voir_aussi: [NONCE, MITM, HMAC]
docs:
  - titre: OWASP – Transaction Authorization
    url: https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Signer un message suffit à empêcher son rejeu."
    reponse: faux
    explication: "La copie garde une signature valide."
    phrase: "Il faut aussi un nonce ou un horodatage."
  - affirmation: "Un rejeu peut réussir sans connaître le contenu du message."
    reponse: vrai
    explication: "Il suffit de renvoyer les mêmes octets."
    phrase: "L'attaquant rejoue un message qu'il ne sait pas lire."
---

## Définition

Une **attaque par rejeu** renvoie **un message légitime capté auparavant** pour reproduire son effet. La parade est de rendre chaque message utilisable une seule fois ou pendant peu de temps.

## Analogie

Réutiliser un ticket déjà composté : il est authentique, mais il a déjà servi.

## En pratique

```http
POST /virements HTTP/1.1
Idempotency-Key: 7f3c9a2e-0b41-4d6a-9f10-2c8e5a1b4d77
X-Timestamp: 1767225600
Content-Type: application/json

{"montant": 50, "vers": "compte-12"}
```

## Pièges courants

- Croire que le chiffrement seul empêche le rejeu applicatif.
- Accepter un horodatage sans limite d'âge.

## À retenir

- Il faut aussi un nonce ou un horodatage.
- L'attaquant rejoue un message qu'il ne sait pas lire.
- Valide ne veut pas dire nouveau.
- Nonce, numéro de séquence ou expiration courte.
