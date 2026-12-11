---
mot: RSA
titre: RSA
niveau: 2
voir_aussi: [CLEPUBLIQUE, CLEPRIVEE, CERTIFICAT]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "RSA sert à chiffrer de gros fichiers."
    reponse: faux
    explication: "Il est trop lent : on chiffre une clé, pas le fichier."
    phrase: "RSA chiffre une clé ou signe, pas de gros fichiers."
  - affirmation: "Une clé RSA de 2048 bits est un minimum aujourd'hui."
    reponse: vrai
    explication: "L'ANSSI conseille plus pour durer."
    phrase: "2048 bits est un minimum aujourd'hui."
---

## Définition

**RSA** est un algorithme **asymétrique** (1977) : une clé publique et une clé privée. Il sert à **signer** et à **échanger une clé**, pas à chiffrer de gros volumes : il est lent. Sa sûreté repose sur la difficulté de factoriser de très grands nombres.

## Analogie

Un cadenas que tout le monde peut fermer, mais que seul son propriétaire peut ouvrir.

## En Java

```java
import java.security.KeyPair;
import java.security.KeyPairGenerator;

class Exemple {
    static KeyPair paire() throws Exception {
        KeyPairGenerator g = KeyPairGenerator.getInstance("RSA");
        g.initialize(3072);           // taille recommandée pour durer
        return g.generateKeyPair();
    }
}
```

## Pièges courants

- Chiffrer un gros fichier directement avec RSA.
- Garder des clés de 1024 bits.

## À retenir

- RSA chiffre une clé ou signe, pas de gros fichiers.
- 2048 bits est un minimum aujourd'hui.
