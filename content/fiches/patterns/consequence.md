---
mot: CONSEQUENCE
titre: Conséquences (d'un patron)
niveau: 1
voir_aussi: [SOLUTION, CONTEXTE, KISS]
docs:
  - titre: Refactoring.Guru – Catalogue des patrons
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un patron bien choisi n'a aucun inconvénient."
    reponse: faux
    explication: "Il ajoute toujours des classes ou de l'indirection."
    phrase: "Tout patron ajoute des classes ou de l'indirection."
  - affirmation: "On compare les conséquences d'un patron avec le gain attendu avant de l'adopter."
    reponse: vrai
    explication: "C'est un choix, pas une obligation."
    phrase: "On compare les conséquences avec le gain attendu."
---

## Définition

Les **conséquences** d'un patron listent ses **avantages** et ses **inconvénients** : plus de souplesse, mais plus de classes, plus d'indirection, un code plus long à suivre. Elles servent à décider s'il vaut le coup.

## Analogie

La notice d'un médicament : les bienfaits, et les effets indésirables.

## En Java

```java
// Avec Stratégie : souple (on ajoute un tarif sans modifier Panier)…
interface Tarif { double prix(double base); }
class Normal implements Tarif { public double prix(double b) { return b; } }
class Etudiant implements Tarif { public double prix(double b) { return b * 0.8; } }

class Panier {
    private final Tarif tarif;
    Panier(Tarif tarif) { this.tarif = tarif; }
    double total(double base) { return tarif.prix(base); }
}
// …mais trois types au lieu d'un if : c'est la conséquence à accepter.
```

## Pièges courants

- Ne regarder que les avantages d'un patron.
- Garder un patron devenu inutile parce qu'on l'a déjà écrit.

## À retenir

- Tout patron ajoute des classes ou de l'indirection.
- On compare les conséquences avec le gain attendu.
