---
mot: ENTITY
titre: "Entity"
niveau: 2
voir_aussi: [INJECT, SERVICE]
docs:
  - titre: "Jakarta Persistence"
    url: https://jakarta.ee/specifications/persistence/
defis:
  - affirmation: "Une entité JPA doit avoir un constructeur sans argument pour être chargée depuis la base."
    reponse: vrai
    explication: "La spécification JPA l'exige pour instancier l'objet lors de la lecture."
    phrase: "Une entité sans constructeur vide : la récupération en base échoue."
  - affirmation: "Exposer une entité directement dans l'API est la pratique recommandée pour ne rien cacher."
    reponse: faux
    explication: "Les champs internes fuient ; un DTO découple l'API du modèle de base."
    phrase: "Exposer une entité directement dans l'API fuite les champs internes ; un DTO est préférable."
---

## Définition

Une **entité** JPA est une classe Java liée à une table : chaque ligne devient un objet, chaque colonne un attribut.

## Analogie

Une fiche d'un classeur : toutes les fiches suivent la même structure, et chacune décrit une personne.

## En pratique

```text
@Entity
@Table(name = "utilisateurs")
class Utilisateur {
    @Id Long id;
    String nom;
}
```

## Pièges courants

- Une entité sans constructeur vide : la récupération en base échoue.
- Exposer une entité directement dans l'API fuite les champs internes ; un DTO est préférable.

## À retenir

- Entité = classe persistée, une ligne par objet.
- Le modèle de base ne doit pas forcément sortir tel quel de l'API.
