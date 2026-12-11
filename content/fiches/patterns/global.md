---
mot: GLOBAL
titre: État global
niveau: 1
voir_aussi: [SINGLETON, DESACCOUPLER]
docs:
  - titre: Refactoring.Guru – Singleton
    url: https://refactoring.guru/fr/design-patterns/singleton
defis:
  - affirmation: "Un singleton se teste aussi facilement qu'un objet passé en paramètre."
    reponse: faux
    explication: "Son état global passe d'un test à l'autre."
    phrase: "Croire que le Singleton se teste facilement : son état passe d'un test à l'autre."
  - affirmation: "On peut souvent remplacer un singleton par un objet unique passé en paramètre."
    reponse: vrai
    explication: "On garde une seule instance, sans l'accès global."
    phrase: "Une seule instance passée en paramètre évite l'accès global."
---

## Définition

Un état **global** est accessible et modifiable **de partout**. C'est le principal reproche fait au Singleton : n'importe quelle classe peut le changer, les dépendances sont **cachées** et les tests se gênent.

## Analogie

Le tableau blanc de la salle des profs : tout le monde peut écrire dessus, personne ne sait qui a effacé quoi.

## En Java

```java
class Compteur {
    private static final Compteur INSTANCE = new Compteur();
    private int valeur;
    static Compteur get() { return INSTANCE; }
    void incrementer() { valeur++; }
}
// N'importe quelle classe peut appeler Compteur.get().incrementer() :
// la dépendance ne se voit pas dans son constructeur.
```

## Pièges courants

- Croire que le Singleton se teste facilement : son état passe d'un test à l'autre.
- Utiliser un Singleton pour éviter de passer un paramètre.

## À retenir

- Un état global se modifie de partout et cache les dépendances.
- Une seule instance passée en paramètre évite l'accès global.
