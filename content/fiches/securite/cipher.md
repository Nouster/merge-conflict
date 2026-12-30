---
mot: CIPHER
titre: "Algorithme de chiffrement"
niveau: 1
voir_aussi: [ENCRYPT, KEY, PLAINTEXT]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Un algorithme maison et secret est plus sûr qu'un standard."
    reponse: faux
    explication: "Il n'a pas été étudié et cache souvent des failles."
    phrase: "La sécurité repose sur la clé, pas sur le secret de l'algorithme."
  - affirmation: "Un bon cipher reste sûr même si son fonctionnement est connu."
    reponse: vrai
    explication: "C'est le principe de Kerckhoffs."
    phrase: "On utilise des algorithmes publics et éprouvés."
---

## Définition

Un **cipher** est un **algorithme qui transforme un texte clair en texte chiffré**, et inversement, à l'aide d'une clé. L'algorithme est public : le secret est la clé.

## Analogie

Une serrure dont le mécanisme est connu, mais dont on garde la clé.

## En pratique

```bash
# Lister les algorithmes de chiffrement disponibles
openssl enc -ciphers
```

## Pièges courants

- Inventer son propre algorithme.
- Utiliser un algorithme dépassé comme DES ou RC4.

## À retenir

- La sécurité repose sur la clé, pas sur le secret de l'algorithme.
- On utilise des algorithmes publics et éprouvés.
