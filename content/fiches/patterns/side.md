---
mot: SIDE
titre: SIDE
niveau: 3
voir_aussi: []
docs:
- titre: en.wikipedia.org
  url: https://en.wikipedia.org/wiki/Side_effect_(computer_science)
defis:
- affirmation: Changement hors du résultat.
  reponse: vrai
  explication: Un side effect (effet de bord) est tout changement visible hors de la valeur renvoyée..
  phrase: Changement hors du résultat.
- affirmation: 'Bonne idée : cacher une écriture dans un getter.'
  reponse: faux
  explication: L'appelant ne s'y attend pas.
  phrase: 'Cacher une écriture dans un getter : l''appelant ne s''y attend pas.'
---

## Définition

Un **side effect** (effet de bord) est tout changement visible hors de la valeur renvoyée.

## Analogie

Cuisiner un plat et laisser la cuisine en désordre.

## En Java

```java
class Caisse {
    private int total;

    void encaisser(int prix) {
        total += prix; // effet de bord sur un champ
    }
}
```

## Pièges courants

- Cacher une écriture dans un getter : l'appelant ne s'y attend pas.
- Vouloir les supprimer tous : on les isole aux bords du programme.

## À retenir

- Changement hors du résultat.
- Les isoler.
