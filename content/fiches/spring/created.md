---
mot: CREATED
titre: "Champ created"
niveau: 1
voir_aussi: ["SAVE", "UPDATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "@EnableJpaAuditing active le remplissage automatique des champs d'audit."
    reponse: vrai
    explication: "Sans lui, les annotations d'audit restent inactives."
    phrase: "Posé une seule fois"
  - affirmation: "Un champ created est mis à jour à chaque modification."
    reponse: faux
    explication: "Il est posé une fois ; le champ de modification suit les changements."
    phrase: "Le confondre avec la date de modification : il ne change plus après la création."
---

## Définition

Un champ **created** garde la date d'insertion d'une entité ; Spring Data le remplit à la première sauvegarde.

## Analogie

Comme la date tamponnée sur un courrier au moment de son dépôt.

## En Java

```java
@Entity
@EntityListeners(AuditingEntityListener.class)
public class Commande {
    @CreatedDate // rempli à la première sauvegarde
    private Instant creeLe;
}
```

## Pièges courants

- Le confondre avec la date de modification : il ne change plus après la création.
- Le remplir à la main : l'audit de Spring Data s'en charge.

## À retenir

- Posé une seule fois
- Activé par @EnableJpaAuditing
