---
mot: ALGORITHME
titre: Algorithme (Stratégie)
niveau: 1
voir_aussi: [STRATEGIE, VARIANTE, CONTEXTE]
docs:
  - titre: Refactoring.Guru – Stratégie
    url: https://refactoring.guru/fr/design-patterns/strategy
defis:
  - affirmation: "Avec Stratégie, on modifie la classe qui calcule à chaque nouvel algorithme."
    reponse: faux
    explication: "On ajoute une classe ; celle qui calcule ne change pas."
    phrase: "On ajoute un algorithme sans modifier la classe qui l'utilise."
  - affirmation: "Toutes les stratégies d'une même famille ont la même interface."
    reponse: vrai
    explication: "C'est ce qui les rend interchangeables."
    phrase: "Les stratégies d'une même famille ont la même interface."
---

## Définition

Un **algorithme** est une suite d'étapes qui calcule un résultat : un tri, un tarif, un itinéraire. Le patron Stratégie met chaque algorithme dans **sa propre classe**, derrière une interface commune, pour pouvoir **en changer** sans toucher au reste.

## Analogie

Un GPS : « le plus rapide », « le plus court », « sans péage ». Même trajet demandé, trois façons de le calculer.

## En Java

```java
interface Itineraire { int minutes(int km); }

class PlusRapide implements Itineraire { public int minutes(int km) { return km / 2; } }
class SansPeage implements Itineraire { public int minutes(int km) { return km; } }

class Gps {
    private Itineraire algo = new PlusRapide();
    void choisir(Itineraire a) { algo = a; }   // on change d'algorithme, pas de code
    int duree(int km) { return algo.minutes(km); }
}
```

## Pièges courants

- Créer une stratégie pour un calcul qui n'a qu'une seule version.
- Donner aux stratégies des méthodes différentes : on ne peut plus les échanger.

## À retenir

- On ajoute un algorithme sans modifier la classe qui l'utilise.
- Les stratégies d'une même famille ont la même interface.
