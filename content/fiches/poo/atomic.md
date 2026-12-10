---
mot: ATOMIC
titre: Atomique
niveau: 3
voir_aussi: [VOLATILE, SYNCHRONIZED, RACE, THREADSAFE]
docs:
  - titre: Oracle – Package java.util.concurrent.atomic
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/package-summary.html
defis:
  - affirmation: "`AtomicInteger.incrementAndGet()` peut être interrompue au milieu."
    reponse: faux
    explication: "L'opération est indivisible : un autre fil ne peut pas s'y glisser."
    phrase: "Enchaîner deux opérations atomiques : l'ensemble ne l'est plus."
  - affirmation: "`AtomicInteger` évite d'utiliser `synchronized` pour un compteur."
    reponse: vrai
    explication: "Elle s'appuie sur des instructions du processeur, sans verrou."
    phrase: "Bon pour un compteur, pas pour un état complexe."
---

## Définition

Une opération **atomique** est **indivisible** : elle se fait en entier ou pas du tout, sans qu'un autre fil puisse s'intercaler. Les classes **`AtomicInteger`**, **`AtomicLong`**… offrent ces opérations pour les compteurs partagés.

## Analogie

Un virement qui ne peut pas s'arrêter à moitié : l'argent part et arrive en même temps.

## En Java

```java
import java.util.concurrent.atomic.AtomicInteger;

class Compteur {
    private final AtomicInteger valeur = new AtomicInteger();

    void incrementer() {
        valeur.incrementAndGet();       // lire + écrire en une seule opération
    }
}
```

## Pièges courants

- Enchaîner deux opérations atomiques : l'ensemble ne l'est plus.
- L'utiliser pour protéger plusieurs variables liées : un verrou est plus adapté.

## À retenir

- Indivisible, sans verrou.
- Bon pour un compteur, pas pour un état complexe.
