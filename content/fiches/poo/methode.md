---
mot: METHODE
titre: Méthode
niveau: 1
voir_aussi: [CLASSE, SURCHARGE, REDEFINITION, STATIQUE]
docs:
  - titre: The Java Tutorials – Defining Methods
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
---

## Définition

Une méthode est une **fonction définie dans une classe**. Elle décrit une action que les objets de cette classe savent faire, et peut lire ou modifier leurs attributs. Sa **signature** est son nom et la liste des types de ses paramètres.

## Analogie

Les boutons d'une machine à café : « expresso », « allongé ». On appuie sans savoir comment la machine s'y prend à l'intérieur.

## En Java

```java
class Thermostat {
    private double temperature = 19.0;

    // type de retour, nom, paramètres
    void augmenter(double delta) {
        temperature += delta;
    }

    boolean estConfortable() {
        return temperature >= 19 && temperature <= 22;
    }

    double getTemperature() {
        return temperature;
    }
}
```

## Pièges courants

- Une méthode qui ne renvoie rien a le type de retour `void` : oublier `return` dans une méthode qui doit renvoyer une valeur ne compile pas.
- Les paramètres sont passés **par valeur** : réaffecter un paramètre dans la méthode ne change pas la variable de l'appelant (mais modifier l'objet référencé, si).
- Des méthodes trop longues : une méthode devrait faire une seule chose, avec un nom qui la décrit (un verbe).

## À retenir

- Signature = nom + types des paramètres (pas le type de retour).
- Par convention, nom en `camelCase` qui commence par un verbe.
- Une méthode `static` appartient à la classe, pas aux objets.
