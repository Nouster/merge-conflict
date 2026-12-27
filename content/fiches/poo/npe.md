---
mot: NPE
titre: "NullPointerException"
niveau: 3
voir_aussi: ["NULL", OPTIONAL]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "Appeler une méthode sur `null` lève une NPE."
    reponse: vrai
    explication: "C'est la cause classique."
    phrase: "Vérifier aux frontières."
  - affirmation: "La NPE est contrôlée par le compilateur."
    reponse: faux
    explication: "Elle est non contrôlée."
    phrase: "Attraper la NPE au lieu de corriger la cause."
---

## Définition

Une NPE survient quand on **utilise une référence `null`** comme un objet.

## Analogie

Frapper à une adresse qui n'existe pas.

## En Java

```java
class Exemple {
  void exemple() {
    String s = null;
    int n = s.length(); // NullPointerException
  }
}
```

## Pièges courants

- Attraper la NPE au lieu de corriger la cause.
- Renvoyer `null` pour une collection vide.

## À retenir

- Vérifier aux frontières.
- `Optional` signale l'absence.
