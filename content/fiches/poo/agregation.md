---
mot: AGREGATION
titre: Agrégation
niveau: 2
voir_aussi: [COMPOSITION, COUPLAGE, DELEGATION]
docs:
  - titre: Wikipédia – Object composition (Aggregation)
    url: https://en.wikipedia.org/wiki/Object_composition
defis:
  - affirmation: "En Java, l'agrégation et la composition s'écrivent avec une syntaxe différente."
    reponse: faux
    explication: "Les deux s'écrivent avec des attributs : la différence est le cycle de vie."
    phrase: "La frontière avec la composition est une question de **sens** (cycle de vie), pas de syntaxe : en Java, les deux s'écrivent avec des attributs."
  - affirmation: "Dans une agrégation, la partie survit à la disparition du tout."
    reponse: vrai
    explication: "C'est ce qui la distingue de la composition."
    phrase: "Composition : la partie meurt avec le tout ; agrégation : elle survit."
---

## Définition

L'agrégation est une relation « **a un** » faible : un objet **regroupe** d'autres objets qui existent indépendamment de lui. Les parties sont souvent fournies de l'extérieur et **survivent au tout**. En UML, on la dessine avec un losange **vide**.

## Analogie

Une équipe de projet et ses développeurs : si le projet s'arrête, les développeurs ne disparaissent pas, ils rejoignent une autre équipe.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Developpeur {
    final String nom;
    Developpeur(String nom) { this.nom = nom; }
}

class Equipe {
    private final List<Developpeur> membres = new ArrayList<>();

    void recruter(Developpeur d) {      // reçu de l'extérieur, non créé ici
        membres.add(d);
    }

    void dissoudre() {
        membres.clear();                // les développeurs existent toujours ailleurs
    }
}
```

## Pièges courants

- La frontière avec la composition est une question de **sens** (cycle de vie), pas de syntaxe : en Java, les deux s'écrivent avec des attributs.
- Partager un même objet entre plusieurs agrégats : une modification se voit partout.

## À retenir

- « A un » + parties indépendantes = agrégation (losange vide).
- Composition : la partie meurt avec le tout ; agrégation : elle survit.
- Les parties arrivent souvent par le constructeur ou une méthode (injection).
