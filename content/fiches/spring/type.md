---
mot: TYPE
titre: "Type"
niveau: 1
voir_aussi: ["LIST", "INTERFACE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Le compilateur Java vérifie la compatibilité des types."
    reponse: vrai
    explication: "Il contrôle les affectations et appels à la compilation."
    phrase: "Un type cadre les valeurs"
  - affirmation: "Java ignore les types à la compilation."
    reponse: faux
    explication: "Java est fortement typé et vérifie les types à la compilation."
    phrase: "Le compilateur les vérifie"
---

## Définition

Catégorie qui définit les **valeurs** et les opérations d'une donnée, vérifiées à la compilation.

## Analogie

Comme la nature d'un contenant : une bouteille ne reçoit pas des pâtes.

## En Java

```java
public <T> T premier(java.util.List<T> items) {
    return items.get(0); // T est un paramètre de type
}
```

## Pièges courants

- Le confondre avec la valeur : dans `int x = 5`, le type est `int`.
- Ranger un `double` dans un `int` : le compilateur demande une conversion.

## À retenir

- Un type cadre les valeurs
- Le compilateur les vérifie
