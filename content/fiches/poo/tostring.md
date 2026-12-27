---
mot: TOSTRING
titre: toString
niveau: 1
voir_aussi: [EQUALS, HASHCODE, OBJECT]
docs:
  - titre: Javadoc – Object.toString
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString()
defis:
  - affirmation: "Un mot de passe affiché par `toString` peut finir dans les journaux."
    reponse: vrai
    explication: "Ne jamais y mettre de données sensibles."
    phrase: "Y mettre des données sensibles (mot de passe) : elles finissent dans les journaux."
  - affirmation: "Comparer deux `toString` est une bonne façon de comparer deux objets."
    reponse: faux
    explication: "Il est fait pour être lu, pas analysé."
    phrase: "S'en servir dans la logique du programme (comparer deux `toString`) : il est fait pour être lu, pas analysé."
---

## Définition

**`toString`** renvoie la **représentation texte** d'un objet. Java l'appelle tout seul quand on affiche l'objet ou qu'on le concatène à une chaîne. Sans redéfinition, on obtient le nom de la classe et un code peu utile.

## Analogie

L'étiquette sur un bocal : on sait ce qu'il contient sans l'ouvrir.

## En Java

```java
class Article {
    final String nom;
    final int prix;
    Article(String nom, int prix) { this.nom = nom; this.prix = prix; }

    @Override
    public String toString() { return nom + " (" + prix + " €)"; }
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new Article("clavier", 49)); // clavier (49 €)
    }
}
```

## Pièges courants

- Y mettre des données sensibles (mot de passe) : elles finissent dans les journaux.
- S'en servir dans la logique du programme (comparer deux `toString`) : il est fait pour être lu, pas analysé.

## À retenir

- La représentation texte d'un objet.
- Appelée automatiquement à l'affichage.
- Pour le débogage et les journaux.
