---
mot: RELATION
titre: Relation
niveau: 2
voir_aussi: [ENTITY, CASCADE, FETCH]
docs:
  - titre: Jakarta Persistence – Entity relationships
    url: https://jakarta.ee/learn/docs/jakartaee-tutorial/current/persist/persistence-intro/persistence-intro.html
defis:
  - affirmation: "Une relation entre entités se déclare uniquement dans la base."
    reponse: faux
    explication: "Elle se déclare aussi dans le code, avec des annotations."
    phrase: "Oublier le côté inverse d'une relation bidirectionnelle : la navigation est à sens unique."
  - affirmation: "Un propriétaire a plusieurs chats : c'est un `@OneToMany`."
    reponse: vrai
    explication: "Un-à-plusieurs."
    phrase: "Annotation de relation = clé étrangère."
---

## Définition

Une **relation** **lie deux entités** : un chat a un propriétaire (`@ManyToOne`), un propriétaire a plusieurs chats (`@OneToMany`). Elle se traduit en clé étrangère en base.

## Analogie

Un lien de parenté : chacun sait de qui il est l'enfant, l'ami ou le voisin.

## En Java

```java
@Entity
class Chat {
    @ManyToOne Proprietaire proprietaire;   // plusieurs chats, un propriétaire
}
```

## Pièges courants

- Oublier le côté inverse d'une relation bidirectionnelle : la navigation est à sens unique.
- Charger sans y penser une relation énorme : le fetch compte.

## À retenir

- Annotation de relation = clé étrangère.
- Une relation bidirectionnelle a un côté propriétaire.
