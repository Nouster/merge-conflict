---
mot: PAYLOAD
titre: Payload (charge utile)
niveau: 3
voir_aussi: [SIGNATURE, METADATA]
docs:
  - titre: RFC 7519 – JSON Web Token
    url: https://datatracker.ietf.org/doc/html/rfc7519
defis:
  - affirmation: "La charge utile d'un JWT signé peut être lue sans la clé."
    reponse: vrai
    explication: "Elle est seulement encodée."
    phrase: "Un JWT signé est encodé, pas chiffré."
  - affirmation: "Signer un JWT rend son contenu secret."
    reponse: faux
    explication: "La signature protège l'intégrité, pas la confidentialité."
    phrase: "Mettre un mot de passe dans un JWT signé : il est lisible par tous, n'y placer que des données non sensibles."
---

## Définition

Le payload est **la partie utile d'un message, celle qu'on voulait transporter**, par opposition aux en-têtes et à la signature. Dans un JWT, c'est le segment du milieu ; en HTTP, c'est le corps de la requête.

## Analogie

La lettre dans l'enveloppe : l'adresse et le cachet ne sont pas le message.

## En pratique

```python
import base64
import json

contenu = {"sub": "lea", "role": "admin"}
segment = base64.urlsafe_b64encode(json.dumps(contenu).encode())

# Aucun secret requis pour relire la charge utile
print(json.loads(base64.urlsafe_b64decode(segment)))
```

## Pièges courants

- Mettre un mot de passe dans un JWT signé : il est lisible par tous, n'y placer que des données non sensibles.
- Accepter un corps de requête sans limite de taille : un envoi énorme épuise la mémoire, borner et répondre 413.

## À retenir

- Un JWT signé est encodé, pas chiffré.
- Vérifier la signature avant de croire le contenu.
