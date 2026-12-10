---
mot: CHAINAGE
titre: Chaînage de méthodes
niveau: 2
voir_aussi: [FLUENT, MONTEUR, BUILDER]
docs:
  - titre: Wikipédia – Chaînage de méthodes
    url: https://en.wikipedia.org/wiki/Method_chaining
defis:
  - affirmation: "Pour chaîner les appels, chaque méthode renvoie `void`."
    reponse: faux
    explication: "Elle renvoie l'objet lui-même (`this`)."
    phrase: "Pour chaîner, chaque méthode renvoie l'objet lui-même."
  - affirmation: "`StringBuilder` permet de chaîner les appels à `append`."
    reponse: vrai
    explication: "Chaque `append` renvoie le même `StringBuilder`."
    phrase: "`StringBuilder` permet de chaîner les appels à `append`."
---

## Définition

Le **chaînage** met des appels **bout à bout** : `a.b().c().d()`. Chaque méthode renvoie l'objet (souvent `this`), sur lequel on appelle la suivante. Le Monteur et les interfaces fluides l'utilisent.

## Analogie

Les wagons d'un train : chacun s'accroche au précédent.

## En Java

```java
class Requete {
    private final StringBuilder sql = new StringBuilder("SELECT *");

    Requete depuis(String table) { sql.append(" FROM ").append(table); return this; }   // renvoie this
    Requete ou(String condition) { sql.append(" WHERE ").append(condition); return this; }
    String construire() { return sql.toString(); }

    static String exemple() {
        return new Requete().depuis("eleve").ou("age > 18").construire();
    }
}
```

## Pièges courants

- Oublier `return this` : la chaîne s'arrête.
- Faire des chaînes si longues qu'une erreur est impossible à situer.

## À retenir

- Pour chaîner, chaque méthode renvoie l'objet lui-même.
- `StringBuilder` permet de chaîner les appels à `append`.
