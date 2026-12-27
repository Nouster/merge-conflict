---
mot: HEAP
titre: Tas (heap)
niveau: 2
voir_aussi: [STACK, GARBAGE, NEW, REFERENCE]
docs:
  - titre: Wikipédia – Tas (mémoire)
    url: https://fr.wikipedia.org/wiki/Tas_(allocation_dynamique)
defis:
  - affirmation: "Les objets du tas sont supprimés à la fin de la méthode qui les a créés."
    reponse: faux
    explication: "Ils restent tant qu'une référence y mène, puis le ramasse-miettes les retire."
    phrase: "Remplir le tas sans le vouloir (liste qui grossit) : `OutOfMemoryError`."
  - affirmation: "`new` crée l'objet dans le tas."
    reponse: vrai
    explication: "La référence est rangée dans la variable, souvent dans la pile."
    phrase: "Tous les objets s'y trouvent."
---

## Définition

Le **tas** (*heap*) est la zone mémoire où vivent **tous les objets**. Il est **partagé**, de **grande taille**, et c'est le **ramasse-miettes** qui le nettoie. Un objet y reste tant qu'au moins une **référence** y mène.

## Analogie

Un entrepôt commun : les objets y restent, on ne garde que leur numéro de rayon.

## En Java

```java
class Demo {
    void exemple() {
        StringBuilder sb = new StringBuilder("Salut");   // objet dans le tas
        // sb (la référence) est dans la pile
        sb = null;                                       // objet candidat au nettoyage
    }
}
```

## Pièges courants

- Remplir le tas sans le vouloir (liste qui grossit) : `OutOfMemoryError`.
- Croire qu'on doit libérer la mémoire à la main : le ramasse-miettes s'en charge.

## À retenir

- Tous les objets s'y trouvent.
- Nettoyé par le ramasse-miettes.
