---
mot: FLUENT
titre: Interface fluide
niveau: 2
voir_aussi: [MONTEUR, DECORATEUR, FACADE]
docs:
  - titre: Martin Fowler – Fluent Interface
    url: https://martinfowler.com/bliki/FluentInterface.html
defis:
  - affirmation: "Une interface fluide est un style d'appel, pas un patron de création."
    reponse: vrai
    explication: "Le Monteur, lui, construit un nouvel objet."
    phrase: "Un style d'appel, pas un patron de création."
  - affirmation: "Une chaîne de vingt appels fluides se débogue facilement."
    reponse: faux
    explication: "Une erreur au milieu est difficile à localiser."
    phrase: "Des chaînes de vingt appels : une erreur au milieu est difficile à localiser."
---

## Définition

Une **interface fluide** enchaîne les appels parce que chaque méthode **renvoie l'objet** (`this`). Le code se lit comme une phrase. Le **Monteur** en utilise souvent une, mais une interface fluide peut aussi configurer un objet existant, sans rien construire.

## Analogie

Commander au comptoir : « un café, allongé, sans sucre, à emporter », d'une seule traite.

## En Java

```java
class Requete {
    private final StringBuilder sql = new StringBuilder();
    Requete select(String c) { sql.append("SELECT ").append(c); return this; }
    Requete from(String t)   { sql.append(" FROM ").append(t); return this; }
    Requete where(String w)  { sql.append(" WHERE ").append(w); return this; }
    String sql() { return sql.toString(); }
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new Requete().select("nom").from("client").where("ville = 'Lyon'").sql());
    }
}
```

## Pièges courants

- Croire que fluide veut dire Monteur : le Monteur construit un nouvel objet, la fluidité est juste un style d'appel.
- Des chaînes de vingt appels : une erreur au milieu est difficile à localiser.

## À retenir

- Chaque méthode renvoie l'objet.
- Un style d'appel, pas un patron de création.
