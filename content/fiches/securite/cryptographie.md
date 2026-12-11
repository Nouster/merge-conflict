---
mot: CRYPTOGRAPHIE
titre: Cryptographie
niveau: 2
voir_aussi: [CHIFFRER, HACHAGE, SYMETRIQUE]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Inventer son propre algorithme secret est plus sûr."
    reponse: faux
    explication: "Seuls les algorithmes publics et éprouvés sont fiables."
    phrase: "On utilise des algorithmes publics et éprouvés."
  - affirmation: "La cryptographie protège aussi l'intégrité et l'authenticité."
    reponse: vrai
    explication: "Pas seulement le secret."
    phrase: "La cryptographie protège le secret, l'intégrité et l'authenticité."
---

## Définition

La **cryptographie** fournit des outils pour **chiffrer** (garder un secret), **hacher** et **signer** (prouver l'intégrité et l'origine). Sa règle d'or : utiliser des **algorithmes publics et éprouvés**, via une bibliothèque reconnue, et ne jamais inventer les siens.

## Analogie

Une serrure de marque testée par des milliers de cambrioleurs, plutôt qu'un verrou bricolé en secret.

## En Java

```java
import java.security.MessageDigest;

class Exemple {
    static byte[] empreinte(byte[] donnees) throws Exception {
        return MessageDigest.getInstance("SHA-256").digest(donnees);   // algorithme public et éprouvé
    }
}
```

## Pièges courants

- Écrire son propre algorithme de chiffrement.
- Utiliser un algorithme obsolète comme MD5 ou DES.

## À retenir

- On utilise des algorithmes publics et éprouvés.
- La cryptographie protège le secret, l'intégrité et l'authenticité.
