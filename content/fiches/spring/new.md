---
mot: NEW
titre: "new"
niveau: 1
voir_aussi: ["INSTANCE", "OBJECT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "L'opérateur new alloue un objet et appelle son constructeur."
    reponse: vrai
    explication: "C'est la création d'instance en Java."
    phrase: "new alloue"
  - affirmation: "L'opérateur new détruit l'objet précédent."
    reponse: faux
    explication: "Java ne détruit pas d'objet avec new : c'est le ramasse-miettes."
    phrase: "new crée une variable"
---

## Définition

Mot-clé Java qui **alloue** un objet en mémoire et appelle son constructeur.

## Analogie

Comme sortir un produit neuf de sa boîte pour l'utiliser.

## En Java

```java
public Chat creer() {
    return new Chat(); // allocation en mémoire
}
```

## Pièges courants

- new crée une variable
- new est facultatif pour un objet

## À retenir

- new alloue
- Le constructeur s'exécute
