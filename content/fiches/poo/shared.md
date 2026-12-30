---
mot: SHARED
titre: "Données partagées"
niveau: 2
voir_aussi: [STATIC, THREAD]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Un champ `static` est unique pour la classe."
    reponse: vrai
    explication: "Toutes les instances le voient."
    phrase: "Partagé et modifiable : prudence."
  - affirmation: "Partager un objet modifiable entre fils est toujours sûr."
    reponse: faux
    explication: "Des écritures concurrentes peuvent se perdre."
    phrase: "Modifier une donnée partagée entre fils sans synchronisation."
---

## Définition

Une donnée partagée est **lue ou écrite par plusieurs objets ou fils**. Un champ `static` en est le cas simple.

## Analogie

Un tableau d'affichage commun : chacun peut le lire et le modifier.

## En Java

```java
class Visite {
  static int total; // partagé entre toutes les instances
  Visite() { total++; }
}
```

## Pièges courants

- Modifier une donnée partagée entre fils sans synchronisation.
- Utiliser `static` juste pour éviter de passer un objet.

## À retenir

- Partagé et modifiable : prudence.
- L'immuable se partage sans risque.
