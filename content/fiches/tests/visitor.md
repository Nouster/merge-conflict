---
mot: VISITOR
titre: "Patron Visitor"
niveau: 3
voir_aussi: [TREE, NODE, PARSE, PITEST]
docs:
  - titre: "Javadoc – FileVisitor"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/FileVisitor.html
defis:
  - affirmation: "Avec ce patron, ajouter une opération ne modifie pas les éléments."
    reponse: vrai
    explication: "On écrit un nouveau visiteur."
    phrase: "Ajouter une opération est simple, ajouter un type coûte plus."
  - affirmation: "Ce patron convient surtout quand de nouveaux types apparaissent souvent."
    reponse: faux
    explication: "Chaque visiteur devrait changer."
    phrase: "Choisir ce patron quand les types d'éléments changent souvent : chaque visiteur doit suivre."
---

## Définition

Le Visitor **ajoute des opérations à une structure d'objets sans modifier leurs classes**. Chaque élément accepte le visiteur et appelle la méthode qui correspond à son type.

## Analogie

Un inspecteur qui passe de pièce en pièce et applique la règle propre à chacune.

## En Java

```java
interface Noeud {
    <R> R accept(Visiteur<R> v);
}

interface Visiteur<R> {
    R nombre(int valeur);
}

record Nombre(int valeur) implements Noeud {
    public <R> R accept(Visiteur<R> v) {
        return v.nombre(valeur); // double dispatch
    }
}
```

## Pièges courants

- Choisir ce patron quand les types d'éléments changent souvent : chaque visiteur doit suivre.
- Partager un visiteur à état entre deux tests sans le recréer.

## À retenir

- Ajouter une opération est simple, ajouter un type coûte plus.
- Les analyseurs de code parcourent souvent un arbre ainsi.
