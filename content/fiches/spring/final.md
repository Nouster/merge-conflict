---
mot: FINAL
titre: "Final"
niveau: 1
voir_aussi: ["ABSTRACT", "CREATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une classe final ne peut pas être étendue."
    reponse: vrai
    explication: "Aucune sous-classe n'est possible."
    phrase: "Fige le choix"
  - affirmation: "Une variable final peut recevoir une nouvelle valeur."
    reponse: faux
    explication: "Elle ne peut être affectée qu'une fois."
    phrase: "Une variable final ne se réaffecte pas"
---

## Définition

**final** fige une variable, une méthode ou une classe : pas de réaffectation, pas de redéfinition, pas d'héritage.

## Analogie

Comme un tampon « définitif » sur un document qu'on ne peut plus modifier.

## En Java

```java
public final class Config {
    public static final int PORT = 8080; // constante
}
```

## Pièges courants

- Croire que l'objet devient immuable : seule la variable ne peut plus changer.
- Confondre `final` et `static` : le second rattache le membre à la classe.

## À retenir

- Fige le choix
- Une variable final ne se réaffecte pas
