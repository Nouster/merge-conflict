---
mot: "PARAMETRE"
titre: "Paramètre"
niveau: 1
voir_aussi: ["METHODE", "SIGNATURE", "VARIABLE"]
docs:
  - titre: The Java Tutorials – Passer des informations à une méthode
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html
defis:
  - affirmation: "Java passe les objets par référence : la méthode peut remplacer l'objet de l'appelant."
    reponse: faux
    explication: "Java passe tout par valeur : pour un objet, c'est la référence qui est copiée."
    phrase: "Croire que la méthode peut remplacer l'objet de l'appelant : Java copie la référence, tout est passé par valeur."
  - affirmation: "Dans `void saluer(String nom)`, `nom` est un paramètre."
    reponse: vrai
    explication: "À l'appel, il reçoit la valeur passée."
    phrase: "Une variable entre les parenthèses de la méthode."
---

## Définition

Un **paramètre** est une variable déclarée **entre les parenthèses** d'une méthode : il reçoit la valeur donnée à l'appel. La valeur passée à l'appel s'appelle l'**argument**.

## Analogie

La commande au restaurant : le plat est la méthode, la précision « sans oignons » est le paramètre.

## En Java

```java
class Salutation {
    void saluer(String nom) {            // nom : paramètre
        System.out.println("Bonjour " + nom);
    }
    void exemple() {
        saluer("Ada");                    // "Ada" : argument
    }
}
```

## Pièges courants

- Croire que la méthode peut remplacer l'objet de l'appelant : Java copie la référence, tout est passé par valeur.
- Oublier l'ordre : les arguments sont associés aux paramètres selon leur position.

## À retenir

- Une variable entre les parenthèses de la méthode.
- La valeur passée à l'appel est l'argument.
