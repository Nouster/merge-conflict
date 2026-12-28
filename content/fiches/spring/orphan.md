---
mot: ORPHAN
titre: "orphanRemoval"
niveau: 2
voir_aussi: ["MERGE", "NESTED"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "orphanRemoval = true supprime l'enfant retiré de la collection."
    reponse: vrai
    explication: "Retirer l'élément provoque sa suppression en base."
    phrase: "Retrait d'un enfant = suppression"
  - affirmation: "orphanRemoval supprime le parent quand un enfant est retiré."
    reponse: faux
    explication: "C'est l'enfant retiré qui est supprimé."
    phrase: "Croire que le parent est supprimé : seul l'enfant retiré de la collection l'est."
---

## Définition

**orphanRemoval** supprime en base un enfant retiré de sa collection parente, au lieu de le laisser sans parent.

## Analogie

Comme jeter une pièce sortie du puzzle, plutôt que de la laisser traîner sur la table.

## En Java

```java
@Entity
public class Commande {
    @OneToMany(mappedBy = "commande", orphanRemoval = true) // supprime les lignes retirées
    private List<Ligne> lignes;
}
```

## Pièges courants

- Croire que le parent est supprimé : seul l'enfant retiré de la collection l'est.
- Remplacer la collection par une neuve : Hibernate lève une erreur, il faut modifier l'existante.

## À retenir

- Retrait d'un enfant = suppression
- Lié à une relation JPA
