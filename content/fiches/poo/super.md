---
mot: SUPER
titre: super
niveau: 1
voir_aussi: [INHERITANCE, REDEFINITION, CONSTRUCTOR, THIS]
docs:
  - titre: The Java Tutorials – Using the Keyword super
    url: https://docs.oracle.com/javase/tutorial/java/IandI/super.html
defis:
  - affirmation: "`super.super.methode()` appelle la méthode de la grand-mère."
    reponse: faux
    explication: "Ça n'existe pas : on ne remonte que d'un niveau."
    phrase: "`super.super.methode()` n'existe pas : on ne remonte que d'un niveau."
  - affirmation: "Sans `super(...)` explicite, Java appelle `super()` tout seul."
    reponse: vrai
    explication: "D'où l'erreur si la mère n'a pas de constructeur sans paramètre."
    phrase: "Sans `super(...)` explicite, Java appelle `super()` tout seul."
---

## Définition

`super` désigne **la partie héritée de l'objet courant**. `super.methode()` appelle la version de la classe mère d'une méthode redéfinie ; `super(...)`, en première ligne d'un constructeur, appelle le constructeur de la classe mère.

## Analogie

Compléter la recette de ses parents : on suit d'abord leur version (`super`), puis on ajoute sa touche personnelle.

## En Java

```java
class Article {
    protected final String titre;

    Article(String titre) {
        this.titre = titre;
    }

    String afficher() {
        return titre;
    }
}

class ArticleSponsorise extends Article {
    private final String marque;

    ArticleSponsorise(String titre, String marque) {
        super(titre);                 // constructeur de Article, en premier
        this.marque = marque;
    }

    @Override
    String afficher() {
        return super.afficher() + " (sponsorisé par " + marque + ")";
    }
}
```

## Pièges courants

- `super(...)` doit être la **première** instruction du constructeur.
- Si la classe mère n'a pas de constructeur sans paramètre, la fille **doit** appeler `super(...)` explicitement.
- `super.super.methode()` n'existe pas : on ne remonte que d'un niveau.

## À retenir

- `super(...)` : constructeur de la mère ; `super.m()` : méthode de la mère.
- Sans `super(...)` explicite, Java appelle `super()` tout seul.
- En PHP, l'équivalent s'écrit `parent::methode()`.
