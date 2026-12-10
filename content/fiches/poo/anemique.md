---
mot: ANEMIQUE
titre: Modèle anémique
niveau: 3
voir_aussi: [ENCAPSULATION, TELL, COHESION, GODCLASS]
docs:
  - titre: Martin Fowler – Anemic Domain Model
    url: https://martinfowler.com/bliki/AnemicDomainModel.html
defis:
  - affirmation: "Un modèle anémique est un modèle sans classes."
    reponse: faux
    explication: "Il a des classes, mais sans comportement : seulement des attributs et des accesseurs."
    phrase: "Générer des getters et setters pour tout : l'objet n'a plus de règles à lui."
  - affirmation: "Dans un modèle anémique, la logique se trouve dans des services."
    reponse: vrai
    explication: "Les objets du domaine ne sont que des sacs de données."
    phrase: "Plus de comportement dans l'objet, moins de setters."
---

## Définition

Un **modèle anémique** est un modèle dont les objets n'ont **que des attributs et des accesseurs**, sans comportement. Toute la **logique** vit dans des classes de service, ce qui revient à de la **programmation procédurale**.

## Analogie

Un livret sans histoire : des fiches de personnages, mais personne ne joue.

## En Java

```java
// Anémique : l'objet n'a pas de comportement
class CompteAnemique {
    private int solde;
    public int getSolde() { return solde; }
    public void setSolde(int s) { solde = s; }
}

// Riche : l'objet protège sa propre règle
class Compte {
    private int solde;
    void debiter(int montant) {
        if (montant > solde) throw new IllegalStateException("Solde insuffisant");
        solde -= montant;
    }
}
```

## Pièges courants

- Générer des getters et setters pour tout : l'objet n'a plus de règles à lui.
- Mettre la logique ailleurs que dans l'objet qui détient les données.

## À retenir

- Les données et leur logique vont ensemble.
- Plus de comportement dans l'objet, moins de setters.
