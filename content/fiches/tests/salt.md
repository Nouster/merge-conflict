---
mot: SALT
titre: "Sel de hachage"
niveau: 3
voir_aussi: [HASH, SEED, RANDOM, TOKEN]
docs:
  - titre: "Javadoc – SecureRandom"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/security/SecureRandom.html
defis:
  - affirmation: "Le sel peut être stocké à côté de l'empreinte."
    reponse: vrai
    explication: "Il n'a pas besoin d'être secret."
    phrase: "Le sel est stocké avec l'empreinte et n'est pas secret."
  - affirmation: "Un seul sel partagé par tous les comptes suffit."
    reponse: faux
    explication: "Les mots de passe identiques redeviendraient visibles."
    phrase: "Utiliser le même sel pour tous les comptes."
---

## Définition

Un salt est **une valeur aléatoire ajoutée à un mot de passe avant de le hacher**. Deux mots de passe identiques donnent alors des empreintes différentes.

## Analogie

Ajouter à chaque recette une épice tirée au sort, notée sur l'étiquette.

## En Java

```java
import java.security.SecureRandom;

class Sel {
    static byte[] nouveau() {
        byte[] sel = new byte[16];
        new SecureRandom().nextBytes(sel); // différent à chaque mot de passe
        return sel;
    }
}
```

## Pièges courants

- Utiliser le même sel pour tous les comptes.
- Comparer deux empreintes recalculées en s'attendant à une égalité avec des sels différents.

## À retenir

- Le sel est stocké avec l'empreinte et n'est pas secret.
- Un test vérifie le mot de passe contre l'empreinte, pas une chaîne fixe.
