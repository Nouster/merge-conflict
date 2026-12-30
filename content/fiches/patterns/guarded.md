---
mot: GUARDED
titre: Guarded suspension
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Guarded suspension
  url: https://en.wikipedia.org/wiki/Guarded_suspension
defis:
- affirmation: Un thread réveillé doit revérifier la condition avant d'agir.
  reponse: vrai
  explication: La condition se revérifie après chaque réveil.
  phrase: La condition se revérifie après chaque réveil.
- affirmation: Un simple if suffit pour tester la condition avant wait.
  reponse: faux
  explication: Utiliser une boucle while autour de wait.
  phrase: 'Tester la garde avec un simple if : utiliser une boucle while autour de wait.'
---

## Définition

Ce patron **suspend un thread tant qu'une condition, la garde, n'est pas vraie**. On évite ainsi d'agir sur un état pas encore prêt, sans boucler à vide.

## Analogie

Attendre devant la porte d'une salle de bain que la lumière s'éteigne avant d'entrer.

## En Java

```java
class Box {
    private String item;
    synchronized String take() throws InterruptedException {
        while (item == null) wait(); // la garde est revérifiée à chaque réveil
        return item;
    }
    synchronized void put(String s) { item = s; notifyAll(); }
}
```

## Pièges courants

- Tester la garde avec un simple if : utiliser une boucle while autour de wait.
- Changer l'état sans prévenir : appeler notifyAll après la modification.

## À retenir

- La condition se revérifie après chaque réveil.
- Le thread attend au lieu d'abandonner.
