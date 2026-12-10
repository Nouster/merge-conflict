---
mot: MASQUER
titre: Masquer la complexité
niveau: 2
voir_aussi: [FACADE, SOUSSYSTEME, UNIFIEE]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Masquer la complexité, c'est la supprimer."
    reponse: faux
    explication: "Elle existe toujours, mais derrière une porte simple."
    phrase: "Masquer la complexité, c'est la mettre derrière une interface simple."
  - affirmation: "Un adaptateur de sortie masque la base de données au métier."
    reponse: vrai
    explication: "Le métier ne voit qu'une interface."
    phrase: "Un adaptateur de sortie masque la base au métier."
---

## Définition

**Masquer** la complexité, c'est la mettre **derrière une interface simple** : le code appelant ne voit plus les détails. La façade masque un sous-système ; un adaptateur masque une base de données. La complexité **existe toujours**, mais à un seul endroit.

## Analogie

Le tableau de bord d'une voiture : un compteur et quelques voyants, le moteur reste sous le capot.

## En Java

```java
interface DepotEleves { void sauver(String nom); }   // ce que voit le métier

class DepotJdbc implements DepotEleves {               // masque le SQL
    public void sauver(String nom) {
        String sql = "INSERT INTO eleve(nom) VALUES (?)";
        System.out.println(sql + " ← " + nom);
    }
}
```

## Pièges courants

- Croire que masquer la complexité la supprime.
- Masquer si bien qu'on ne peut plus accéder à une option dont on a besoin.

## À retenir

- Masquer la complexité, c'est la mettre derrière une interface simple.
- Un adaptateur de sortie masque la base au métier.
