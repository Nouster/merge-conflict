---
mot: "NULL"
titre: "null"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Appeler une méthode sur `null` lève `NullPointerException`."
    reponse: vrai
    explication: "Il n'y a pas d'objet."
    phrase: "Préférer une valeur vide ou `Optional`."
  - affirmation: "`null` est un objet vide."
    reponse: faux
    explication: "Ce n'est pas un objet."
    phrase: "Renvoyer `null` pour une collection vide."
---

## Définition

`null` signifie **aucune référence d'objet** ; l'utiliser mène à `NullPointerException`.

## Analogie

Une adresse vide sur une enveloppe.

## En Java

```java
class Names {
    String upper(String s) { return s == null ? "" : s.toUpperCase(); }   // cas géré
}
```

## Pièges courants

- Renvoyer `null` pour une collection vide.
- Oublier de vérifier une valeur reçue.

## À retenir

- Préférer une valeur vide ou `Optional`.
- Vérifier aux frontières.
