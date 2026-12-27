---
mot: LEAF
titre: "Feuille d'un arbre"
niveau: 3
voir_aussi: [NODE, TREE, ROOT]
docs:
  - titre: "Java API – TreeNode"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/tree/TreeNode.html
defis:
  - affirmation: "Dans un arbre d'un seul nœud, la racine est aussi une feuille."
    reponse: vrai
    explication: "Elle n'a pas d'enfant."
    phrase: "La racine seule est aussi une feuille."
  - affirmation: "Un nœud qui n'a qu'un enfant compte comme une feuille."
    reponse: faux
    explication: "Il faut zéro enfant."
    phrase: "Croire qu'un nœud avec un seul enfant est une feuille."
---

## Définition

Une **feuille** (leaf) est **un nœud sans enfant**. Dans un algorithme récursif, c'est souvent le cas d'arrêt à tester en premier.

## Analogie

Au bout de la branche, il n'y a plus de fourche, seulement une feuille.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

record Noeud(Noeud gauche, Noeud droite) {
    boolean isLeaf() { return gauche == null && droite == null; }
}

class NoeudTest {
    @Test
    void sansEnfant() {
        assertTrue(new Noeud(null, null).isLeaf());
    }
}
```

## Pièges courants

- Croire qu'un nœud avec un seul enfant est une feuille.
- Oublier l'arbre vide dans les cas de test.

## À retenir

- Aucun enfant : c'est une feuille.
- La racine seule est aussi une feuille.
