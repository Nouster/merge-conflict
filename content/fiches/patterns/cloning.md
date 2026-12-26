---
mot: "CLONING"
titre: "Clonage"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Prototype"
    url: https://refactoring.guru/fr/design-patterns/prototype
defis:
  - affirmation: "Une copie superficielle partage les objets référencés."
    reponse: vrai
    explication: "Seules les références sont copiées."
    phrase: "Un constructeur de copie est souvent plus clair."
  - affirmation: "Un clonage duplique toujours tous les objets liés."
    reponse: faux
    explication: "Cela dépend du type de copie."
    phrase: "Faire une copie superficielle d'un objet qui contient des listes."
---

## Définition

Le **clonage** produit un nouvel objet en **copiant un existant** ; c'est l'idée du patron Prototype.

## Analogie

Photocopier un formulaire rempli plutôt que de le remplir à nouveau.

## En Java

```java
record Point(int x, int y) {
    Point copy() { return new Point(x, y); }   // copie d'un modèle
}
```

## Pièges courants

- Faire une copie superficielle d'un objet qui contient des listes.
- S'appuyer sur `Cloneable`, mal conçu en Java.

## À retenir

- Un constructeur de copie est souvent plus clair.
- Copie superficielle : les références sont partagées.
