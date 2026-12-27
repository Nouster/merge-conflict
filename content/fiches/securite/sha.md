---
mot: SHA
titre: SHA (Secure Hash Algorithm)
niveau: 2
voir_aussi: [DIGEST, HASH, HMAC]
docs:
  - titre: NIST – Hash Functions (FIPS 180-4)
    url: https://csrc.nist.gov/pubs/fips/180-4/upd1/final
defis:
  - affirmation: "SHA-256 est recommandé pour stocker des mots de passe."
    reponse: faux
    explication: "Il est trop rapide ; il faut une fonction lente."
    phrase: "Pour les mots de passe, on utilise bcrypt ou Argon2."
  - affirmation: "SHA-1 n'est plus sûr contre les collisions."
    reponse: vrai
    explication: "Des collisions réelles ont été publiées en 2017."
    phrase: "SHA-1 doit être abandonné pour les signatures."
---

## Définition

**SHA** désigne une famille de **fonctions de hachage** standardisées par le NIST : SHA-1 (cassée), SHA-2 (dont SHA-256) et SHA-3. Elles produisent une empreinte rapide à calculer et à sens unique.

## Analogie

Un broyeur très précis : le même document donne toujours les mêmes confettis, mais on ne recolle pas le document.

## En pratique

```bash
sha256sum archive.tar.gz
# Vérifier contre le fichier d'empreintes publié
sha256sum -c SHA256SUMS
```

## Pièges courants

- Utiliser SHA-1 ou MD5 « parce que c'est plus court ».
- Prendre SHA-256 pour un chiffrement.

## À retenir

- Pour les mots de passe, on utilise bcrypt ou Argon2.
- SHA-1 doit être abandonné pour les signatures.
- SHA-2 et SHA-3 : intégrité ; SHA-1 : à éviter.
- Jamais seul pour des mots de passe.
