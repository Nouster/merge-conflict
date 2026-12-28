---
mot: LIST
titre: "List"
niveau: 1
voir_aussi: ["TYPE", "SINGLE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une List Java peut contenir deux fois le même élément."
    reponse: vrai
    explication: "Elle autorise les doublons, contrairement à un Set."
    phrase: "Une liste est ordonnée"
  - affirmation: "Une List Java est toujours de taille fixe."
    reponse: faux
    explication: "Une ArrayList grandit au besoin."
    phrase: "Ajouter un élément à `List.of(…)` : cette liste ne se modifie pas."
---

## Définition

Collection **ordonnée** qui autorise les doublons et l'accès par indice.

## Analogie

Comme une file de clients numérotés, où une même personne peut revenir.

## En Java

```java
public List<String> noms() {
    return new ArrayList<>(); // collection ordonnée
}
```

## Pièges courants

- Croire qu'elle refuse les doublons : c'est le rôle d'un `Set`.
- Ajouter un élément à `List.of(…)` : cette liste ne se modifie pas.

## À retenir

- Une liste est ordonnée
- Les doublons sont permis
