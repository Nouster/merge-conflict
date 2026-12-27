---
mot: SIGNATURE
titre: Signature numérique
niveau: 2
voir_aussi: [PRIVATEKEY, PUBLICKEY, HMAC]
docs:
  - titre: NIST – Digital Signature Standard (FIPS 186-5)
    url: https://csrc.nist.gov/pubs/fips/186-5/final
defis:
  - affirmation: "Une signature numérique rend le message confidentiel."
    reponse: faux
    explication: "Le message reste lisible."
    phrase: "Signer prouve, chiffrer cache."
  - affirmation: "La clé publique suffit pour vérifier une signature."
    reponse: vrai
    explication: "La clé privée ne sert qu'à signer."
    phrase: "On signe avec la privée, on vérifie avec la publique."
---

## Définition

Une **signature numérique** prouve **qui a produit un message et qu'il n'a pas changé**. Elle est créée avec la clé privée et vérifiée par quiconque avec la clé publique.

## Analogie

Un sceau de cire : un seul possède le cachet, tout le monde reconnaît l'empreinte.

## En pratique

```bash
openssl dgst -sha256 -sign privee.pem -out doc.sig doc.pdf
openssl dgst -sha256 -verify publique.pem -signature doc.sig doc.pdf
```

## Pièges courants

- Croire qu'une signature chiffre le contenu.
- Vérifier avec une clé publique reçue dans le même message.

## À retenir

- Signer prouve, chiffrer cache.
- On signe avec la privée, on vérifie avec la publique.
- Privée pour signer, publique pour vérifier.
- Authenticité et intégrité, pas confidentialité.
