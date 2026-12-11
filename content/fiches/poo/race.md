---
mot: RACE
titre: Race condition
niveau: 3
voir_aussi: [SYNCHRONIZED, ATOMIC, THREADSAFE, VOLATILE]
docs:
  - titre: Wikipédia – Situation de compétition
    url: https://fr.wikipedia.org/wiki/Situation_de_comp%C3%A9tition
defis:
  - affirmation: "Une race condition se reproduit à chaque exécution."
    reponse: faux
    explication: "Elle dépend du timing : elle apparaît parfois, ce qui la rend difficile à trouver."
    phrase: "Ajouter des pauses (`sleep`) pour la faire disparaître : elle revient."
  - affirmation: "`compteur++` depuis deux fils peut perdre des incréments."
    reponse: vrai
    explication: "Lecture, addition et écriture sont trois étapes qui s'entremêlent."
    phrase: "On protège l'accès partagé (`synchronized`, atomique)."
---

## Définition

Une **race condition** (condition de compétition) apparaît quand le **résultat dépend de l'ordre** dans lequel plusieurs fils accèdent à une donnée partagée. Le bug est **intermittent**.

## Analogie

Deux personnes qui modifient le même document en même temps : la dernière sauvegarde écrase l'autre.

## En Java

```java
class Compteur {
    int valeur;

    void incrementer() {
        valeur++;        // lire, ajouter, écrire : trois étapes qui peuvent se croiser
    }
}
```

## Pièges courants

- Ajouter des pauses (`sleep`) pour la faire disparaître : elle revient.
- La chercher avec un seul test : elle peut passer cent fois et échouer à la cent unième.

## À retenir

- Résultat qui dépend de l'ordre des fils.
- On protège l'accès partagé (`synchronized`, atomique).
