---
mot: SUPPRESS
titre: "Suppression d'avertissements"
niveau: 3
voir_aussi: [LINT, WARNING, ANNOTATION]
docs:
  - titre: "Java API – SuppressWarnings"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/SuppressWarnings.html
defis:
  - affirmation: "`@SuppressWarnings` fait taire un avertissement sans corriger le code."
    reponse: vrai
    explication: "Le comportement reste identique."
    phrase: "Toujours justifier."
  - affirmation: "Le mieux est d'annoter la classe entière pour être tranquille."
    reponse: faux
    explication: "On masquerait trop."
    phrase: "Annoter toute la classe et masquer des avertissements futurs."
---

## Définition

**Supprimer un avertissement** consiste à **dire à l'outil de se taire à un endroit précis**, avec par exemple `@SuppressWarnings`. Le code ne change pas : le risque signalé reste.

## Analogie

Couper l'alarme d'une seule pièce, en notant pourquoi sur l'interrupteur.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Conversion {
    @SuppressWarnings("unchecked") // justifié : liste créée juste au-dessus
    static List<String> noms() {
        Object brut = new ArrayList<String>();
        return (List<String>) brut;
    }
}
```

## Pièges courants

- Annoter toute la classe et masquer des avertissements futurs.
- Supprimer un avertissement sans expliquer pourquoi il est faux ici.

## À retenir

- La portée la plus petite possible.
- Toujours justifier.
