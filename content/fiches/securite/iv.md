---
mot: IV
titre: Vecteur d'initialisation
niveau: 2
voir_aussi: [CBC, GCM, NONCE]
docs:
  - titre: NIST – SP 800-38A
    url: https://csrc.nist.gov/pubs/sp/800/38/a/final
defis:
  - affirmation: "Le vecteur d'initialisation doit rester secret."
    reponse: faux
    explication: "Il est transmis avec le message."
    phrase: "L'IV n'est pas secret mais doit changer."
  - affirmation: "Réutiliser un IV en GCM avec la même clé est grave."
    reponse: vrai
    explication: "La sécurité du mode s'effondre."
    phrase: "Un IV GCM ne sert qu'une fois par clé."
---

## Définition

L'**IV** est une **valeur initiale différente à chaque chiffrement**. Grâce à elle, deux messages identiques chiffrés avec la même clé donnent des résultats différents.

## Analogie

Mélanger le jeu de cartes avant chaque partie : mêmes règles, déroulé différent.

## En Java

```java
import java.security.SecureRandom;
import javax.crypto.spec.GCMParameterSpec;

class Iv {
    static GCMParameterSpec nouveau() {
        byte[] iv = new byte[12];
        new SecureRandom().nextBytes(iv);   // neuf à chaque message
        return new GCMParameterSpec(128, iv);
    }
}
```

## Pièges courants

- Coder un IV en dur.
- Utiliser en CBC un IV prévisible.

## À retenir

- L'IV n'est pas secret mais doit changer.
- Un IV GCM ne sert qu'une fois par clé.
- Unique à chaque message.
- Pas secret, mais jamais recyclé.
