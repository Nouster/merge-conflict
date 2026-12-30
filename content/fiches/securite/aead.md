---
mot: AEAD
titre: AEAD
niveau: 2
voir_aussi: [GCM, HMAC, AES]
docs:
  - titre: RFC 5116 – AEAD
    url: https://www.rfc-editor.org/rfc/rfc5116
defis:
  - affirmation: "Un mode AEAD protège la confidentialité mais pas l'intégrité."
    reponse: faux
    explication: "Il protège les deux."
    phrase: "AEAD chiffre et authentifie."
  - affirmation: "Les données associées sont authentifiées sans être chiffrées."
    reponse: vrai
    explication: "Elles restent lisibles mais non modifiables."
    phrase: "AEAD protège aussi des en-têtes en clair."
---

## Définition

**AEAD** (chiffrement authentifié avec données associées) **chiffre et détecte toute modification** en une seule opération. Des données en clair, comme un en-tête, peuvent être liées au message.

## Analogie

Une enveloppe scellée avec l'adresse écrite dessus : le contenu est caché, et toute retouche brise le sceau.

## En pratique

```bash
# TLS 1.3 : toutes les suites sont AEAD
openssl ciphers -v -s -tls1_3
```

## Pièges courants

- Ignorer l'échec de vérification de l'étiquette.
- Réutiliser un nonce avec la même clé.

## À retenir

- AEAD chiffre et authentifie.
- AEAD protège aussi des en-têtes en clair.
- Secret et intégrité ensemble.
- AES-GCM et ChaCha20-Poly1305.
