---
mot: "SETTER"
titre: "Setter"
niveau: 1
voir_aussi: ["ATTRIBUT", "ACCESSEUR", "PRIVE"]
docs:
  - titre: The Java Tutorials – Contrôler l'accès aux membres d'une classe
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
defis:
  - affirmation: "Un setter doit toujours affecter la valeur sans la vérifier."
    reponse: faux
    explication: "Il peut refuser une valeur invalide : c'est son intérêt."
    phrase: "Écrire un setter sans aucun contrôle : autant laisser l'attribut public."
  - affirmation: "Un objet immuable n'a aucun setter."
    reponse: vrai
    explication: "Tout est fixé par le constructeur."
    phrase: "Un objet immuable n'en a aucun."
---

## Définition

Un **setter** est une méthode qui **modifie un attribut privé**, par convention nommée `setNom`. Il permet de **vérifier** la valeur avant de l'accepter.

## Analogie

Le guichet d'une banque : on ne touche pas au coffre, on dépose via le guichet, qui contrôle l'opération.

## En Java

```java
class Compte {
    private double solde;

    void setSolde(double solde) {
        if (solde < 0) throw new IllegalArgumentException("solde négatif");
        this.solde = solde;
    }
}
```

## Pièges courants

- Écrire un setter sans aucun contrôle : autant laisser l'attribut public.
- Générer un setter pour chaque attribut par réflexe : un objet immuable n'en a aucun.

## À retenir

- Modifie un attribut privé, en vérifiant la valeur.
- Un objet immuable n'en a aucun.
