---
mot: VALIDATE
titre: Validation des entrées
niveau: 2
voir_aussi: [SANITIZE, ALLOWLIST, CANONICAL]
docs:
  - titre: OWASP – Input Validation
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
defis:
  - affirmation: "La validation côté navigateur suffit."
    reponse: faux
    explication: "On peut la contourner."
    phrase: "La validation se refait côté serveur."
  - affirmation: "Valider, c'est accepter ou refuser sans modifier."
    reponse: vrai
    explication: "La transformation est un assainissement."
    phrase: "Valider vérifie la conformité."
---

## Définition

**Valider**, c'est **vérifier qu'une entrée respecte ce qui est attendu** (type, taille, format, valeurs permises) et la refuser sinon, côté serveur.

## Analogie

Le videur qui compare ta tenue au code vestimentaire : il laisse entrer ou non, il ne te rhabille pas.

## En Java

```java
import java.util.regex.Pattern;

class Saisie {
    private static final Pattern CODE_POSTAL = Pattern.compile("\\d{5}");

    static boolean codePostalValide(String s) {
        return s != null && CODE_POSTAL.matcher(s).matches();  // tout le texte
    }
}
```

## Pièges courants

- Compter sur la validation pour remplacer les requêtes paramétrées.
- Décrire les valeurs interdites au lieu des valeurs attendues.

## À retenir

- La validation se refait côté serveur.
- Valider vérifie la conformité.
- Côté serveur, par liste de ce qui est permis.
- Une défense parmi d'autres.
