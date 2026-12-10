---
mot: ORDRE
titre: Ordre des décorateurs
niveau: 2
voir_aussi: [DECORATEUR, EMPILER, CHAINE]
docs:
  - titre: Refactoring.Guru – Décorateur
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "L'ordre des décorateurs n'a jamais d'importance."
    reponse: faux
    explication: "Compresser puis chiffrer ne donne pas la même chose que l'inverse."
    phrase: "L'ordre des décorateurs peut changer le résultat."
  - affirmation: "Le décorateur le plus extérieur est appelé en premier."
    reponse: vrai
    explication: "Puis il relaie vers l'intérieur."
    phrase: "Le décorateur le plus extérieur est appelé en premier."
---

## Définition

Quand on empile des décorateurs, l'**ordre** compte : le plus **extérieur** agit en premier sur l'appel, et en dernier sur le résultat. Compresser puis chiffrer, ou chiffrer puis compresser, ne donne pas le même fichier.

## Analogie

S'habiller : chaussettes puis chaussures, ça marche ; l'inverse, beaucoup moins.

## En Java

```java
interface Texte { String lire(); }

record Brut(String s) implements Texte { public String lire() { return s; } }
record Crochets(Texte t) implements Texte { public String lire() { return "[" + t.lire() + "]"; } }
record Court(Texte t) implements Texte { public String lire() { return t.lire().substring(0, 2); } }

class Demo {
    static void exemple() {
        System.out.println(new Crochets(new Court(new Brut("salut"))).lire());   // [sa]
        System.out.println(new Court(new Crochets(new Brut("salut"))).lire());   // [s : l'ordre change le résultat
    }
}
```

## Pièges courants

- Croire que l'ordre des décorateurs n'a jamais d'importance.
- Laisser chaque appelant empiler les décorateurs dans un ordre différent.

## À retenir

- L'ordre des décorateurs peut changer le résultat.
- Le décorateur le plus extérieur est appelé en premier.
