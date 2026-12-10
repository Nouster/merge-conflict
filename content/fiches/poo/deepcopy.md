---
mot: DEEPCOPY
titre: Copie profonde
niveau: 3
voir_aussi: [CLONE, ALIAS, DEFENSIVE, SERIALISATION]
docs:
  - titre: Wikipédia – Copie d'objet
    url: https://en.wikipedia.org/wiki/Object_copying
defis:
  - affirmation: "Après une copie profonde, modifier la copie modifie aussi l'original."
    reponse: faux
    explication: "Elle duplique tout le contenu : les deux objets sont indépendants."
    phrase: "S'arrêter au premier niveau : une liste copiée contient encore les mêmes éléments."
  - affirmation: "Une copie profonde est plus coûteuse qu'une copie de surface."
    reponse: vrai
    explication: "Il faut parcourir et dupliquer tout le graphe d'objets."
    phrase: "Tous les niveaux sont dupliqués."
---

## Définition

Une **copie profonde** (*deep copy*) **duplique l'objet et tous les objets qu'il contient**, à tous les niveaux. L'original et la copie sont **totalement indépendants**, contrairement à une copie de surface.

## Analogie

Recopier tout un dossier avec ses sous-dossiers, au lieu de créer seulement des raccourcis.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Adresse {
    String ville;
    Adresse(String ville) { this.ville = ville; }
    Adresse copie() { return new Adresse(ville); }
}

class Client {
    List<Adresse> adresses = new ArrayList<>();

    Client copieProfonde() {
        Client c = new Client();
        for (Adresse a : adresses) c.adresses.add(a.copie());   // chaque élément est dupliqué
        return c;
    }
}
```

## Pièges courants

- S'arrêter au premier niveau : une liste copiée contient encore les mêmes éléments.
- Boucler sur des références circulaires : la copie ne se termine pas.

## À retenir

- Tous les niveaux sont dupliqués.
- Plus coûteuse, mais sûre.
