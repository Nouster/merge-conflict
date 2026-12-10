---
mot: GCM
titre: Mode GCM
niveau: 2
voir_aussi: [AES, HMAC, ECB]
docs:
  - titre: NIST – SP 800-38D (GCM)
    url: https://csrc.nist.gov/pubs/sp/800/38/d/final
defis:
  - affirmation: "GCM protège seulement la confidentialité."
    reponse: faux
    explication: "Il vérifie aussi l'intégrité."
    phrase: "GCM chiffre et vérifie l'intégrité."
  - affirmation: "Réutiliser le même vecteur d'initialisation avec la même clé casse GCM."
    reponse: vrai
    explication: "Il doit être unique."
    phrase: "Le vecteur d'initialisation doit être unique pour chaque message."
---

## Définition

**GCM** (Galois/Counter Mode) est un mode de chiffrement **authentifié** : il chiffre et ajoute une **étiquette** qui détecte toute modification. AES-GCM est le choix courant aujourd'hui. Le **vecteur d'initialisation** (12 octets) doit être **unique** pour chaque message avec une même clé.

## Analogie

Une enveloppe opaque avec un sceau de cire : on ne lit pas, et on voit si elle a été ouverte.

## En Java

```java
import java.security.SecureRandom;
import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

class Exemple {
    static byte[] chiffrer(SecretKey cle, byte[] texte) throws Exception {
        byte[] iv = new byte[12];
        new SecureRandom().nextBytes(iv);               // un vecteur neuf à chaque message
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.ENCRYPT_MODE, cle, new GCMParameterSpec(128, iv));
        return c.doFinal(texte);
    }
}
```

## Pièges courants

- Réutiliser le même vecteur d'initialisation pour plusieurs messages.
- Ignorer l'échec de vérification de l'étiquette au déchiffrement.

## À retenir

- GCM chiffre et vérifie l'intégrité.
- Le vecteur d'initialisation doit être unique pour chaque message.
