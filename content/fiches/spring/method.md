---
mot: METHOD
titre: "Méthode"
niveau: 2
voir_aussi: ["POJO", "DUMMY"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Une méthode Java appartient toujours à une classe ou une interface."
    reponse: vrai
    explication: "Java n'autorise pas de méthode libre au niveau du fichier."
    phrase: "Une méthode a une signature : nom et paramètres"
  - affirmation: "Une méthode void doit obligatoirement retourner une valeur."
    reponse: faux
    explication: "void signifie justement qu'elle ne retourne rien."
    phrase: "Vouloir utiliser le résultat d'une méthode `void` : elle n'en renvoie pas."
---

## Définition

Bloc de code **nommé** rattaché à une classe, appelé avec ses arguments. Elle peut être d'instance ou `static`.

## Analogie

Une recette : on la nomme, on lui donne des ingrédients, elle rend un plat.

## En Java

```java
public class Calcul {
    public int doubler(int n) { // méthode d'instance
        return n * 2;
    }
}
```

## Pièges courants

- L'écrire hors d'une classe : en Java, elle doit appartenir à un type.
- Vouloir utiliser le résultat d'une méthode `void` : elle n'en renvoie pas.

## À retenir

- Une méthode a une signature : nom et paramètres
- Une méthode de test porte l'annotation @Test
