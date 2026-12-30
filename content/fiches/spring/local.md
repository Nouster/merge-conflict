---
mot: LOCAL
titre: "Variable locale"
niveau: 1
voir_aussi: ["SINGLE", "TYPE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "En Java, une variable locale doit être initialisée avant d'être lue."
    reponse: vrai
    explication: "Le compilateur refuse de lire une variable locale non affectée."
    phrase: "Elle ne sort pas du bloc"
  - affirmation: "Une variable locale a automatiquement la valeur zéro en Java."
    reponse: faux
    explication: "Une variable locale doit être initialisée explicitement."
    phrase: "Elle doit être initialisée"
---

## Définition

Variable déclarée dans une méthode ou un bloc, **invisible** en dehors de ce bloc.

## Analogie

Comme une note au brouillon qui ne sort pas du bureau.

## En Java

```java
public void calcul() {
    int total = 0; // variable locale à la méthode
}
```

## Pièges courants

- S'en servir hors de son bloc : elle n'y existe plus.
- La lire avant de lui donner une valeur : le compilateur refuse.

## À retenir

- Elle ne sort pas du bloc
- Elle doit être initialisée
