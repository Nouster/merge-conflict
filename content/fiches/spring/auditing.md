---
mot: AUDITING
titre: Auditing
niveau: 2
voir_aussi: [ENTITY, TABLE, REPOSITORY]
docs:
  - titre: Spring Data JPA – Auditing
    url: https://docs.spring.io/spring-data/jpa/reference/auditing.html
defis:
  - affirmation: "L'audit JPA remplit les dates tout seul sans aucune configuration."
    reponse: faux
    explication: "Il faut l'activer avec `@EnableJpaAuditing`."
    phrase: "Oublier `@EnableJpaAuditing` : les champs restent vides."
  - affirmation: "`@CreatedDate` et `@LastModifiedDate` remplissent des dates automatiquement."
    reponse: vrai
    explication: "Une fois l'audit activé."
    phrase: "À activer, puis des annotations sur les champs."
---

## Définition

L'**auditing** **suit qui a créé ou modifié une ligne, et quand** : Spring Data remplit des champs comme `@CreatedDate` ou `@LastModifiedBy` à chaque enregistrement.

## Analogie

Le registre d'un hôtel : on note à chaque passage qui est entré et à quelle heure.

## En Java

```java
@EntityListeners(AuditingEntityListener.class)
@Entity
class Chat {
    @CreatedDate Instant creeLe;
}
```

## Pièges courants

- Oublier `@EnableJpaAuditing` : les champs restent vides.
- Compter sur l'audit pour la sécurité : il note, il n'empêche rien.

## À retenir

- À activer, puis des annotations sur les champs.
- Il enregistre, il ne protège pas.
