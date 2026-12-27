---
mot: ENCODE
titre: Encodage
niveau: 2
voir_aussi: [ENCRYPT, ESCAPE, CANONICAL]
docs:
  - titre: MDN – Base64
    url: https://developer.mozilla.org/en-US/docs/Glossary/Base64
defis:
  - affirmation: "Encoder en Base64 protège un mot de passe."
    reponse: faux
    explication: "N'importe qui peut le décoder."
    phrase: "L'encodage n'est pas un chiffrement."
  - affirmation: "Un encodage est réversible sans clé."
    reponse: vrai
    explication: "Seule la règle de conversion est nécessaire."
    phrase: "Décoder ne demande aucun secret."
---

## Définition

**Encoder**, c'est **changer la représentation** d'une donnée pour la transporter ou l'afficher correctement. La règle est publique : ce n'est pas une protection du secret.

## Analogie

Écrire un message en morse : il change de forme, mais tout le monde peut le lire.

## En pratique

```bash
echo -n 'alice:secret' | base64          # YWxpY2U6c2VjcmV0
echo 'YWxpY2U6c2VjcmV0' | base64 -d      # sans aucune clé
```

## Pièges courants

- Confondre encoder, chiffrer et hacher.
- Décoder deux fois après avoir filtré.

## À retenir

- L'encodage n'est pas un chiffrement.
- Décoder ne demande aucun secret.
- Encoder n'est pas cacher.
- Choisir l'encodage selon le contexte de sortie.
