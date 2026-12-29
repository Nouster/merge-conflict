---
mot: QUORUM
titre: Quorum
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Quorum
  url: https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo
defis:
- affirmation: Deux majorités d'un même groupe ont au moins un nœud commun.
  reponse: vrai
  explication: La majorité empêche les décisions divergentes.
  phrase: La majorité empêche les décisions divergentes.
- affirmation: La moitié exacte des nœuds forme une majorité.
  reponse: faux
  explication: Exiger plus de la moitié des nœuds.
  phrase: 'Prendre la moitié exacte comme majorité : exiger plus de la moitié des nœuds.'
---

## Définition

Le quorum est **le nombre minimal de nœuds qui doivent approuver une opération**. En exigeant une majorité, deux groupes séparés ne peuvent pas décider chacun de leur côté.

## Analogie

Une assemblée ne vote que si assez de membres sont présents.

## En Java

```java
class Demo {
    static boolean quorum(int acks, int nodes) {
        return acks >= nodes / 2 + 1; // majorité stricte
    }
    public static void main(String[] args) {
        System.out.println(quorum(3, 5));
    }
}
```

## Pièges courants

- Prendre la moitié exacte comme majorité : exiger plus de la moitié des nœuds.
- Ajouter un nœud pair en pensant mieux tolérer les pannes : préférer un nombre impair.

## À retenir

- La majorité empêche les décisions divergentes.
- Avec 5 nœuds, le quorum majoritaire est 3.
