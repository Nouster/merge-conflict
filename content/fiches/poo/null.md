---
mot: "NULL"
titre: "null"
niveau: 1
voir_aussi: ["STRING", "VARIABLE", "ATTRIBUT"]
docs:
  - titre: The Java Tutorials – Types de données primitifs
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "`null` est un objet vide, sur lequel on peut appeler des méthodes."
    reponse: faux
    explication: "Il désigne l'absence d'objet : appeler une méthode dessus plante."
    phrase: "Appeler une méthode sur `null` : le programme plante avec une `NullPointerException`."
  - affirmation: "Un attribut de type objet non initialisé vaut `null`."
    reponse: vrai
    explication: "Les types primitifs, eux, valent 0 ou `false`."
    phrase: "Tester `!= null` avant d'appeler."
---

## Définition

`null` est la valeur d'une **référence qui ne pointe vers aucun objet**. Appeler une méthode dessus lève une `NullPointerException`.

## Analogie

Un fil de téléphone qui n'est branché à rien : on peut le tenir, mais personne ne répond.

## En Java

```java
class Demo {
    void exemple() {
        String nom = null;
        if (nom != null) {
            System.out.println(nom.length());   // évite NullPointerException
        }
    }
}
```

## Pièges courants

- Appeler une méthode sur `null` : le programme plante avec une `NullPointerException`.
- Croire que `null` est un objet vide : c'est l'absence d'objet.

## À retenir

- `null` = aucune référence.
- Tester `!= null` avant d'appeler.
