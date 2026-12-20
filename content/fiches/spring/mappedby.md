---
mot: MAPPEDBY
titre: mappedBy
niveau: 2
voir_aussi: [RELATION, ENTITY, TABLE]
docs:
  - titre: Jakarta Persistence – OneToMany
    url: https://jakarta.ee/specifications/persistence/3.1/apidocs/jakarta.persistence/jakarta/persistence/onetomany
defis:
  - affirmation: "`mappedBy` se met sur le côté qui porte la clé étrangère."
    reponse: faux
    explication: "Il se met sur le côté inverse, qui ne la porte pas."
    phrase: "Le placer des deux côtés : JPA ne sait plus où se trouve la clé étrangère."
  - affirmation: "Sans `mappedBy`, JPA peut créer une table de jointure en trop."
    reponse: vrai
    explication: "Il ne sait pas que les deux côtés sont la même relation."
    phrase: "Sans lui, une table de jointure de trop."
---

## Définition

**`mappedBy`** désigne, **côté inverse d'une relation bidirectionnelle**, le champ de l'autre entité qui porte la clé étrangère. Il évite que JPA traite la relation comme deux relations distinctes.

## Analogie

Deux personnes sur une photo : l'étiquette est collée sur l'une, l'autre renvoie vers elle.

## En Java

```java
@Entity
class Proprietaire {
    @OneToMany(mappedBy = "proprietaire")     // le champ `proprietaire` de Chat porte la clé
    List<Chat> chats;
}
```

## Pièges courants

- Le placer des deux côtés : JPA ne sait plus où se trouve la clé étrangère.
- Le oublier : une table de jointure apparaît et le modèle diverge du schéma voulu.

## À retenir

- Il se place côté inverse.
- Sans lui, une table de jointure de trop.
