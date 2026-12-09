---
mot: "JAVADOC"
titre: "Javadoc"
niveau: 1
voir_aussi: ["JDK", "METHODE", "PARAMETRE"]
docs:
  - titre: Documentation Java – Outil javadoc
    url: https://docs.oracle.com/en/java/javase/21/javadoc/javadoc.html
defis:
  - affirmation: "Un commentaire `/* … */` suffit pour être repris dans la documentation."
    reponse: faux
    explication: "Il faut deux étoiles : `/** … */`."
    phrase: "Écrire `/* … */` avec une seule étoile : ce commentaire est ignoré par l'outil."
  - affirmation: "`@param` décrit un paramètre dans un commentaire Javadoc."
    reponse: vrai
    explication: "Comme `@return` décrit le résultat."
    phrase: "`@param` et `@return` détaillent entrées et sortie."
---

## Définition

La **Javadoc** est un commentaire spécial `/** … */`, placé **juste avant** une classe ou une méthode, que l'outil `javadoc` transforme en **pages HTML** de documentation. Les balises `@param` et `@return` détaillent les entrées et la sortie.

## Analogie

La notice d'un appareil, écrite par ceux qui l'ont fabriqué, directement à côté de chaque bouton.

## En Java

```java
class Taxe {
    /**
     * Calcule le prix toutes taxes comprises.
     * @param prix le prix hors taxe
     * @return le prix avec 20 % de TVA
     */
    double ttc(double prix) {
        return prix * 1.2;
    }
}
```

## Pièges courants

- Écrire `/* … */` avec une seule étoile : ce commentaire est ignoré par l'outil.
- Décrire ce que dit déjà le nom de la méthode : mieux vaut expliquer le « pourquoi » et les cas limites.

## À retenir

- Commentaire `/** … */` avant une classe ou une méthode.
- `@param` et `@return` détaillent entrées et sortie.
