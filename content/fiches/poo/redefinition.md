---
mot: REDEFINITION
titre: Redéfinition
niveau: 3
voir_aussi: [SURCHARGE, POLYMORPHISME, INHERITANCE, SUPER]
docs:
  - titre: The Java Tutorials – Overriding and Hiding Methods
    url: https://docs.oracle.com/javase/tutorial/java/IandI/override.html
defis:
  - affirmation: "Une méthode `public` peut être redéfinie en `protected`."
    reponse: faux
    explication: "On ne peut pas réduire la visibilité."
    phrase: "Réduire la visibilité (une méthode `public` redéfinie en `protected`) : interdit."
  - affirmation: "Sans `@Override`, une faute de frappe crée une nouvelle méthode sans prévenir."
    reponse: vrai
    explication: "L'annotation fait vérifier la redéfinition par le compilateur."
    phrase: "Oublier `@Override` et se tromper d'un caractère dans le nom : on crée une nouvelle méthode sans le savoir."
---

## Définition

La redéfinition (*overriding*) consiste, dans une classe fille, à **réécrire une méthode héritée avec exactement la même signature**. C'est la version de la classe réelle de l'objet qui s'exécute : c'est le moteur du polymorphisme. L'annotation `@Override` demande au compilateur de vérifier qu'on redéfinit bien quelque chose.

## Analogie

Une recette de famille reprise par la génération suivante : même nom de plat, mais chacun la prépare à sa façon.

## En Java

```java
class Notification {
    String message() {
        return "Nouvelle notification";
    }
}

class NotificationMail extends Notification {
    @Override
    String message() {
        return "Nouveau mail : " + super.message();
    }

    @Override
    public String toString() {           // redéfinition d'une méthode de Object
        return "NotificationMail";
    }
}
```

## Pièges courants

- Oublier `@Override` et se tromper d'un caractère dans le nom : on crée une nouvelle méthode sans le savoir.
- Réduire la visibilité (une méthode `public` redéfinie en `protected`) : interdit.
- Redéfinir `equals` sans redéfinir `hashCode` : les collections (`HashMap`, `HashSet`) se comportent mal.

## À retenir

- Même signature, dans une **classe fille**.
- Toujours mettre `@Override`.
- `super.methode()` appelle la version de la classe mère ; une méthode `final` ne peut pas être redéfinie.
