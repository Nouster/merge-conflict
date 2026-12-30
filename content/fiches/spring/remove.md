---
mot: REMOVE
titre: "remove (EntityManager)"
niveau: 3
voir_aussi: ["STRING", "REDUCE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "em.remove(user) marque l'entité pour suppression au commit."
    reponse: vrai
    explication: "Le DELETE SQL part à la fin de la transaction."
    phrase: "Entité gérée seulement"
  - affirmation: "em.remove(user) envoie immédiatement un DELETE à la base."
    reponse: faux
    explication: "Le DELETE est différé jusqu'au flush ou au commit."
    phrase: "Croire que la ligne disparaît tout de suite : le `DELETE` part au flush ou au commit."
---

## Définition

Marque une entité **gérée** comme **supprimée** : elle est effacée en base au commit.

## Analogie

Comme barrer un nom sur une liste, en attendant de la rendre définitive.

## En Java

```java
void demo(EntityManager em, User user) {
    em.remove(user); // suppression en base au commit
}
```

## Pièges courants

- Croire que la ligne disparaît tout de suite : le `DELETE` part au flush ou au commit.
- L'appeler sur une entité détachée : JPA lève une exception.

## À retenir

- Entité gérée seulement
- Effet au commit
