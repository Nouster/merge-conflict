---
mot: "SIGNATURE"
titre: "Signature"
niveau: 1
voir_aussi: ["METHODE", "PARAMETRE", "SURCHARGE"]
docs:
  - titre: The Java Tutorials – Définir des méthodes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Le type de retour fait partie de la signature d'une méthode."
    reponse: faux
    explication: "Seuls le nom et les types des paramètres en font partie."
    phrase: "Croire que le type de retour compte : on ne peut pas surcharger sur lui seul."
  - affirmation: "Deux méthodes de même nom peuvent coexister si leurs signatures diffèrent."
    reponse: vrai
    explication: "C'est la surcharge."
    phrase: "Elle distingue deux méthodes de même nom."
---

## Définition

La **signature** d'une méthode est son **nom** et les **types de ses paramètres**. Elle sert à **distinguer** deux méthodes de même nom : c'est ce qui rend la surcharge possible.

## Analogie

Un nom et une pointure : deux paires de chaussures peuvent porter le même nom si la pointure diffère.

## En Java

```java
class Calcul {
    int additionner(int a, int b) { return a + b; }
    double additionner(double a, double b) { return a + b; }   // autre signature
}
```

## Pièges courants

- Croire que le type de retour compte : on ne peut pas surcharger sur lui seul.
- Confondre signature et en-tête complet : l'en-tête contient aussi le type de retour et les modificateurs.

## À retenir

- Nom + types des paramètres.
- Elle distingue deux méthodes de même nom.
