---
mot: VOLATILE
titre: volatile
niveau: 3
voir_aussi: [SYNCHRONIZED, ATOMIC, RACE, MONITEUR]
docs:
  - titre: The Java Tutorials – Atomicité et visibilité
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/atomic.html
defis:
  - affirmation: "`volatile` rend `compteur++` sûr entre plusieurs fils."
    reponse: faux
    explication: "Il garantit la visibilité, pas l'atomicité : `++` reste en deux étapes."
    phrase: "L'utiliser pour un compteur : `valeur++` n'est pas atomique."
  - affirmation: "Un attribut `volatile` booléen sert bien de signal d'arrêt."
    reponse: vrai
    explication: "Un fil voit tout de suite la valeur écrite par un autre."
    phrase: "Visibilité oui, atomicité non."
---

## Définition

**`volatile`** garantit que **chaque lecture voit la dernière écriture**, quel que soit le fil. Il règle la **visibilité**, pas l'**atomicité** des opérations composées.

## Analogie

Un tableau d'affichage dans le hall : tout le monde voit le message à jour, mais personne n'est protégé s'il veut le modifier à deux.

## En Java

```java
class Arret {
    private volatile boolean arret;       // chaque fil voit la valeur à jour

    void demander() { arret = true; }

    void boucle() {
        while (!arret) {
            // travail
        }
    }
}
```

## Pièges courants

- L'utiliser pour un compteur : `valeur++` n'est pas atomique.
- Sans lui, un fil peut ne jamais voir le changement d'un autre.

## À retenir

- Visibilité oui, atomicité non.
- Adapté aux simples drapeaux.
