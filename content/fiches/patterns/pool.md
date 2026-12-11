---
mot: POOL
titre: Pool d'objets
niveau: 2
voir_aussi: [POIDSMOUCHE, SINGLETON, FABRIQUE]
docs:
  - titre: Wikipédia – Object pool
    url: https://en.wikipedia.org/wiki/Object_pool_pattern
defis:
  - affirmation: "Un objet rendu au pool avec une transaction ouverte ne gêne personne."
    reponse: faux
    explication: "Le client suivant en hérite."
    phrase: "Rendre un objet dans un état sale (transaction ouverte) : le client suivant en hérite."
  - affirmation: "Oublier de rendre un objet emprunté peut bloquer l'application."
    reponse: vrai
    explication: "Le pool se vide."
    phrase: "Oublier de rendre l'objet : le pool se vide et l'application se bloque."
---

## Définition

Un **pool d'objets** garde une **réserve d'objets coûteux à créer** (connexions à la base, threads) et les **prête** au lieu de les recréer. Contrairement au **Poids-mouche**, un objet du pool n'est utilisé que par un seul client à la fois : on l'emprunte, puis on le rend.

## Analogie

Les vélos en libre-service : on en prend un à la borne, on le rend ensuite, au lieu d'acheter un vélo par trajet.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

class Connexion { final int id; Connexion(int id) { this.id = id; } }

class PoolConnexions {
    private final Deque<Connexion> libres = new ArrayDeque<>();
    PoolConnexions(int taille) { for (int i = 1; i <= taille; i++) libres.push(new Connexion(i)); }
    Connexion emprunter() { return libres.pop(); }   // un seul client à la fois
    void rendre(Connexion c) { libres.push(c); }
}

class Demo {
    public static void main(String[] args) {
        PoolConnexions pool = new PoolConnexions(2);
        Connexion c = pool.emprunter();
        pool.rendre(c);                                // la même connexion resservira
        System.out.println(pool.emprunter().id == c.id);
    }
}
```

## Pièges courants

- Oublier de rendre l'objet : le pool se vide et l'application se bloque.
- Rendre un objet dans un état sale (transaction ouverte) : le client suivant en hérite.

## À retenir

- Réutiliser des objets coûteux.
- Emprunter puis rendre, un client à la fois.
- Partager en même temps, c'est le Poids-mouche.
