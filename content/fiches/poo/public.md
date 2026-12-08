---
mot: PUBLIC
titre: public
niveau: 2
voir_aussi: [PRIVE, PROTEGE, ENCAPSULATION]
docs:
  - titre: Tutoriel Java (Oracle) – Controlling Access
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
---

## Définition

**`public`** rend une classe, une méthode ou un attribut **visible de partout**. C'est le niveau le plus ouvert, à côté de `protected` (la famille), du niveau package (sans mot-clé) et de `private` (la classe seule).

## Analogie

La vitrine d'un magasin : tout le monde la voit depuis la rue, alors que l'arrière-boutique reste privée.

## En Java

```java
class Compte {
    private int solde;               // caché

    public void deposer(int montant) { // ouvert à tous, mais contrôlé
        if (montant > 0) solde += montant;
    }

    public int solde() { return solde; }
}
```

## Pièges courants

- Rendre les attributs `public` : n'importe qui peut les mettre dans un état incohérent.
- Tout mettre en `public` « au cas où » : chaque élément public devient un engagement difficile à retirer.

## À retenir

- Visible de partout.
- Méthodes publiques, attributs privés.
- Le plus fermé possible par défaut.
