---
mot: CRYPTOGRAPHY
titre: Cryptographie
niveau: 2
voir_aussi: [ENCRYPT, HASH, SIGNATURE]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Écrire son propre algorithme de chiffrement est plus sûr."
    reponse: faux
    explication: "Il n'a pas été éprouvé."
    phrase: "On utilise des algorithmes et bibliothèques reconnus."
  - affirmation: "La cryptographie sert aussi à vérifier l'intégrité."
    reponse: vrai
    explication: "Pas seulement à cacher."
    phrase: "Elle chiffre, signe et vérifie."
---

## Définition

La **cryptographie** regroupe les techniques qui assurent **confidentialité, intégrité et authenticité** : chiffrement, hachage, signature, échange de clés.

## Analogie

Une boîte à outils : un cadenas, un sceau et un cachet ne servent pas au même besoin.

## En pratique

```bash
openssl rand -hex 32          # secret aléatoire
sha256sum fichier.iso         # intégrité
gpg --verify doc.sig doc.pdf  # authenticité
```

## Pièges courants

- Confondre encodage, hachage et chiffrement.
- Négliger la gestion des clés.

## À retenir

- On utilise des algorithmes et bibliothèques reconnus.
- Elle chiffre, signe et vérifie.
- Choisir l'outil selon le besoin.
- Ne jamais inventer son algorithme.
