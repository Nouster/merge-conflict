---
mot: PBKDF
titre: "PBKDF (dérivation de clé)"
niveau: 3
voir_aussi: [BCRYPT, SALT, HASH, ARGON]
docs:
  - titre: "RFC 8018 – PKCS #5"
    url: https://www.rfc-editor.org/rfc/rfc8018
defis:
  - affirmation: "PBKDF2 doit être aussi rapide que possible."
    reponse: faux
    explication: "Sa lenteur freine les essais."
    phrase: "PBKDF2 est volontairement lent."
  - affirmation: "PBKDF2 utilise un sel et un nombre d'itérations."
    reponse: vrai
    explication: "Les deux sont enregistrés avec le résultat."
    phrase: "PBKDF2 combine sel et itérations."
---

## Définition

**PBKDF** (*Password-Based Key Derivation Function*, surtout **PBKDF2**) transforme un mot de passe en clé ou en empreinte en **répétant un calcul des centaines de milliers de fois** avec un sel. Chaque essai d'un attaquant coûte alors cher.

## Analogie

Un verrou qu'on doit tourner 600 000 fois : supportable une fois, épuisant pour tester des millions de clés.

## En Java

```java
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;

class Exemple {
    static byte[] deriver(char[] mdp, byte[] sel) throws Exception {
        PBEKeySpec spec = new PBEKeySpec(mdp, sel, 600_000, 256); // itérations
        return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
                .generateSecret(spec).getEncoded();
    }
}
```

## Pièges courants

- Garder un nombre d'itérations fixé il y a dix ans.
- Réutiliser le même sel pour tous.

## À retenir

- PBKDF2 est volontairement lent.
- PBKDF2 combine sel et itérations.
- Sel unique et nombreuses itérations.
