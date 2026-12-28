---
mot: OBJECT
titre: "Objet"
niveau: 1
voir_aussi: ["INSTANCE", "NEW"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Deux objets d'une même classe peuvent avoir des états différents."
    reponse: vrai
    explication: "Chaque objet porte ses propres valeurs de champs."
    phrase: "Un objet naît d'une classe"
  - affirmation: "Deux objets d'une même classe partagent toujours tous leurs champs."
    reponse: faux
    explication: "Seuls les champs statiques sont partagés."
    phrase: "Comparer deux objets avec `==` : on compare les références, pas le contenu."
---

## Définition

Instance d'une **classe** qui porte un état propre et des comportements.

## Analogie

Comme une voiture fabriquée sur un plan : même modèle, immatriculation différente.

## En Java

```java
private Chat chat = new Chat(); // objet créé depuis la classe
```

## Pièges courants

- Confondre objet et classe : l'objet est créé d'après la classe.
- Comparer deux objets avec `==` : on compare les références, pas le contenu.

## À retenir

- Un objet naît d'une classe
- Chaque objet a son état
