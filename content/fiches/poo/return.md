---
mot: RETURN
titre: return
niveau: 1
voir_aussi: [METHODE, VOID, OBJET]
docs:
  - titre: Tutoriel Java (Oracle) – Returning a Value from a Method
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/returnvalue.html
---

## Définition

**`return`** termine une méthode et **renvoie sa valeur** à celui qui l'a appelée. Le type de la valeur doit correspondre au type de retour déclaré.

## Analogie

Le serveur qui revient en cuisine avec votre plat : la commande est finie, il vous rend le résultat.

## En Java

```java
class Panier {
    int total(int prix, int quantite) {
        return prix * quantite; // la méthode s'arrête ici et rend la valeur
    }
}
```

## Pièges courants

- Écrire du code après un `return` : il ne s'exécute jamais (et ne compile pas).
- Oublier le `return` dans une branche d'un `if` : le compilateur le refuse.

## À retenir

- Rend une valeur et termine la méthode.
- Le type doit correspondre au type de retour.
