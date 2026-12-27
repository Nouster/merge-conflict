---
mot: TAMPERING
titre: "Tampering (altération)"
niveau: 3
voir_aussi: [STRIDE, INTEGRITY, HMAC, SIGNATURE]
docs:
  - titre: "OWASP – Threat Modeling"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
defis:
  - affirmation: "Le chiffrement seul empêche toujours l'altération."
    reponse: faux
    explication: "Il faut un contrôle d'authenticité."
    phrase: "Contre l'altération : signature ou HMAC."
  - affirmation: "Le tampering est la modification non autorisée de données."
    reponse: vrai
    explication: "C'est la lettre T de STRIDE."
    phrase: "Le tampering attaque l'intégrité."
---

## Définition

Le **tampering** est la **modification non autorisée** de données, en transit ou stockées : prix d'un panier, cookie, fichier. Il attaque l'**intégrité**.

## Analogie

Un chèque dont on a ajouté un zéro après la signature.

## En pratique

```http
POST /commande HTTP/1.1
Host: boutique.exemple.fr
Content-Type: application/json

{"article": 12, "prix": 1}
```

## Pièges courants

- Faire confiance à un prix envoyé par le navigateur.
- Stocker des droits dans un cookie non signé.

## À retenir

- Contre l'altération : signature ou HMAC.
- Le tampering attaque l'intégrité.
- Tampering = altération.
