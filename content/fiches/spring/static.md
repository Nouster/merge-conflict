---
mot: STATIC
titre: "Static"
niveau: 1
voir_aussi: ["MAIN", "OVERRIDE"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un membre static appartient à la classe et non à une instance."
    reponse: vrai
    explication: "On l'appelle via le nom de la classe."
    phrase: "static appartient à la classe"
  - affirmation: "Une méthode static peut utiliser this pour désigner l'objet courant."
    reponse: faux
    explication: "Elle n'a pas d'objet courant, donc pas de this."
    phrase: "Utiliser `this` dans une méthode `static` : aucun objet n'est là."
---

## Définition

Membre rattaché à la **classe** plutôt qu'à une instance. On peut l'appeler sans créer d'objet.

## Analogie

Comme le panneau d'entrée d'un parc : il est là pour tous, sans achat de billet.

## En Java

```java
public static int compter() {
    return 0; // appelable sans instance
}
```

## Pièges courants

- Le confondre avec une constante : il faut `static final`.
- Utiliser `this` dans une méthode `static` : aucun objet n'est là.

## À retenir

- static appartient à la classe
- Pas besoin d'objet
