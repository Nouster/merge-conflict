---
mot: PEM
titre: "Format PEM"
niveau: 1
voir_aussi: [SSH, KMS]
docs:
  - titre: "RFC 7468 – Textual Encodings"
    url: https://www.rfc-editor.org/rfc/rfc7468
defis:
  - affirmation: "Un fichier PEM est toujours chiffré."
    reponse: faux
    explication: "Il est encodé en Base64 ; le chiffrement est facultatif."
    phrase: "Croire qu'un fichier PEM est protégé parce qu'il est illisible : le Base64 n'est pas un chiffrement."
  - affirmation: "Un bloc PEM commence par une ligne `-----BEGIN`."
    reponse: vrai
    explication: "La ligne précise ce que contient le bloc."
    phrase: "Un PEM est du texte entre `BEGIN` et `END`."
---

## Définition

**PEM** est un **format texte pour les clés et les certificats** : du Base64 entre une ligne `BEGIN` et une ligne `END`.

## Analogie

Une lettre recopiée en caractères simples : facile à transmettre, pas secrète pour autant.

## En pratique

```bash
chmod 400 cle.pem
ssh -i cle.pem deploy@serveur
```

## Pièges courants

- Croire qu'un fichier PEM est protégé parce qu'il est illisible : le Base64 n'est pas un chiffrement.
- Versionner une clé privée PEM dans Git.

## À retenir

- Un PEM est du texte entre `BEGIN` et `END`.
- Une clé privée se protège avec des droits stricts.
