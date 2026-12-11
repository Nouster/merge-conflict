---
mot: AES
titre: AES
niveau: 2
voir_aussi: [SYMETRIQUE, GCM, CHIFFRER]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "AES est un algorithme à deux clés."
    reponse: faux
    explication: "Il est symétrique : une seule clé."
    phrase: "AES est un algorithme symétrique, à une seule clé."
  - affirmation: "AES s'utilise avec un mode de chiffrement comme GCM."
    reponse: vrai
    explication: "Seul, il chiffre un bloc de 16 octets."
    phrase: "On l'utilise avec un mode comme GCM."
---

## Définition

**AES** (Advanced Encryption Standard) est l'algorithme de **chiffrement symétrique** standard depuis 2001. Il chiffre des blocs de 16 octets avec une clé de 128, 192 ou 256 bits. On l'utilise avec un **mode** comme GCM pour chiffrer des messages entiers.

## Analogie

Un coffre-fort standard que toutes les banques utilisent : éprouvé et rapide.

## En Java

```java
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;

class Exemple {
    static SecretKey nouvelleCle() throws Exception {
        KeyGenerator kg = KeyGenerator.getInstance("AES");
        kg.init(256);                 // clé de 256 bits
        return kg.generateKey();
    }
}
```

## Pièges courants

- Écrire `Cipher.getInstance("AES")` sans mode : Java choisit ECB.
- Dériver la clé d'un mot de passe sans fonction lente.

## À retenir

- AES est un algorithme symétrique, à une seule clé.
- On l'utilise avec un mode comme GCM.
