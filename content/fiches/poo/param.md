---
mot: PARAM
titre: "@param"
niveau: 2
voir_aussi: [JAVADOC, PARAMETER]
docs:
  - titre: "JLS – Lexical Structure"
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html
defis:
  - affirmation: "`@param` est lu par `javadoc`."
    reponse: vrai
    explication: "L'outil en tire la documentation."
    phrase: "Une ligne par paramètre."
  - affirmation: "`@param` vérifie la valeur à l'exécution."
    reponse: faux
    explication: "C'est un commentaire."
    phrase: "Répéter le nom du paramètre sans rien expliquer."
---

## Définition

`@param` est **l'étiquette Javadoc** qui décrit un paramètre.

## Analogie

La notice d'un ingrédient dans une recette.

## En Java

```java
class Caisse {
  /** @param montant somme en euros */
  void payer(int montant) { }
}
```

## Pièges courants

- Répéter le nom du paramètre sans rien expliquer.
- Laisser une description périmée.

## À retenir

- Une ligne par paramètre.
- Elle précise unité et contraintes.
