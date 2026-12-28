---
mot: INSTANCE
titre: "Instance"
niveau: 1
voir_aussi: ["NEW", "OBJECT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une classe peut donner naissance à plusieurs instances."
    reponse: vrai
    explication: "Chaque new crée un exemplaire distinct."
    phrase: "Une instance vient d'une classe"
  - affirmation: "Une classe ne peut produire qu'une seule instance."
    reponse: faux
    explication: "Une classe peut en produire autant qu'on veut."
    phrase: "Confondre instance et classe : l'instance est un objet créé d'après la classe."
---

## Définition

Exemplaire **concret** d'une classe, créé en mémoire, avec ses propres valeurs.

## Analogie

Comme un exemplaire imprimé d'un même modèle de livre.

## En Java

```java
private Chat chat = new Chat(); // une instance de Chat
```

## Pièges courants

- Confondre instance et classe : l'instance est un objet créé d'après la classe.
- Croire qu'il n'y en a qu'une : chaque `new` en crée une autre.

## À retenir

- Une instance vient d'une classe
- Une classe en a plusieurs
