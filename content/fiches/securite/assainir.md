---
mot: ASSAINIR
titre: Assainir une entrée
niveau: 2
voir_aussi: [ECHAPPER, ALLOWLIST, CANONIQUE]
docs:
  - titre: OWASP – Input Validation Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
defis:
  - affirmation: "Une entrée assainie pour le HTML est sûre partout."
    reponse: faux
    explication: "Chaque contexte a ses dangers."
    phrase: "Une entrée sûre pour le HTML ne l'est pas forcément ailleurs."
  - affirmation: "On assainit au plus près de l'usage."
    reponse: vrai
    explication: "Là où l'on connaît le contexte."
    phrase: "On assainit pour un contexte précis, au plus près de l'usage."
---

## Définition

**Assainir** (sanitize), c'est **nettoyer** une entrée avant de l'utiliser : retirer ou neutraliser ce qui est dangereux pour **un contexte précis**. Ce qui est sûr dans du HTML ne l'est pas dans une requête SQL ou une commande shell. On combine trois gestes : valider (refuser ce qui ne va pas), assainir, et échapper au moment de l'affichage.

## Analogie

Laver des légumes : on ne les lave pas de la même façon pour une salade ou pour une soupe.

## En Java

```java
import java.util.regex.Pattern;

class Exemple {
    static final Pattern CODE_POSTAL = Pattern.compile("\\d{5}");

    static String codePostal(String saisie) {
        String propre = saisie.strip();                       // assainir : retirer les espaces
        if (!CODE_POSTAL.matcher(propre).matches())           // valider : refuser le reste
            throw new IllegalArgumentException("code postal invalide");
        return propre;
    }
}
```

## Pièges courants

- Assainir une seule fois à l'entrée, puis réutiliser la valeur dans tous les contextes.
- Écrire son propre filtre anti-script au lieu d'une bibliothèque éprouvée.

## À retenir

- On assainit pour un contexte précis, au plus près de l'usage.
- Une entrée sûre pour le HTML ne l'est pas forcément ailleurs.
