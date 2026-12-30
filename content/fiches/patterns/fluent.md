---
mot: FLUENT
titre: Fluent interface
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Fluent interface
  url: https://martinfowler.com/bliki/FluentInterface.html
defis:
- affirmation: Une méthode qui renvoie l'objet courant permet d'enchaîner l'appel suivant.
  reponse: vrai
  explication: Les appels s'enchaînent.
  phrase: Les appels s'enchaînent.
- affirmation: Une méthode qui renvoie void peut être suivie d'un autre appel chaîné.
  reponse: faux
  explication: Renvoyer un objet pour poursuivre.
  phrase: 'Renvoyer void dans une méthode de la chaîne : renvoyer un objet pour poursuivre.'
---

## Définition

Une interface fluide **permet d'enchaîner les appels qui se lisent comme une phrase**. Chaque méthode renvoie un objet sur lequel continuer.

## Analogie

Commander au comptoir d'une traite, un grand café avec du lait à emporter.

## En Java

```java
class Query {
    private final StringBuilder sql = new StringBuilder();
    Query select(String c) { sql.append("SELECT ").append(c); return this; } // permet d'enchaîner
    Query from(String t) { sql.append(" FROM ").append(t); return this; }
    public String toString() { return sql.toString(); }
}
```

## Pièges courants

- Renvoyer void dans une méthode de la chaîne : renvoyer un objet pour poursuivre.
- Croire que toute interface fluide est un Builder : elle peut ne rien construire.

## À retenir

- Les appels s'enchaînent.
- La lisibilité est l'objectif.
