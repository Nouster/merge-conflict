---
mot: LECTURE
titre: Côté lecture (CQRS)
niveau: 3
voir_aussi: [CQRS, ECRITURE, PROJECTION, DTO]
docs:
  - titre: Martin Fowler – CQRS
    url: https://martinfowler.com/bliki/CQRS.html
defis:
  - affirmation: "Le côté lecture de CQRS vérifie les règles métier."
    reponse: faux
    explication: "Il ne modifie rien : les règles sont côté écriture."
    phrase: "Le côté lecture ne modifie rien."
  - affirmation: "Le côté lecture peut utiliser un modèle différent, taillé pour les écrans."
    reponse: vrai
    explication: "Des DTO plats, des vues dénormalisées."
    phrase: "Le côté lecture peut avoir un modèle taillé pour les écrans."
---

## Définition

Dans CQRS, le **côté lecture** répond aux **requêtes** et **ne modifie rien**. Il peut utiliser un modèle à part, **taillé pour l'affichage** (des DTO plats, une table dénormalisée), pour être rapide sans gêner le modèle métier.

## Analogie

Le menu affiché dans la vitrine d'un restaurant : fait pour être lu vite, il ne commande rien en cuisine.

## En Java

```java
import java.util.List;

record LigneCommandeVue(long id, String client, String statut, double total) {}   // DTO plat

interface LectureCommandes {
    List<LigneCommandeVue> dernieres(int n);   // aucune méthode qui modifie
}
```

## Pièges courants

- Mettre des règles métier côté lecture.
- Faire modifier des données par une requête de lecture.

## À retenir

- Le côté lecture ne modifie rien.
- Le côté lecture peut avoir un modèle taillé pour les écrans.
