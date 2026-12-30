---
mot: RELOAD
titre: "Relecture (refresh)"
niveau: 1
voir_aussi: ["UPDATE", "SAVE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "refresh relit l'état stocké en base."
    reponse: vrai
    explication: "Il écrase les modifications non enregistrées en mémoire."
    phrase: "Écrase la copie locale"
  - affirmation: "refresh enregistre les modifications en base."
    reponse: faux
    explication: "Il fait le contraire : il lit depuis la base."
    phrase: "Croire que `refresh` enregistre : il écrase au contraire les modifications en mémoire."
---

## Définition

**Relire** une entité depuis la base remplace la copie en mémoire par les dernières valeurs stockées.

## Analogie

Comme rafraîchir une page web pour voir la version publiée.

## En Java

```java
public class ClientService {
    public void relire(EntityManager em, Client client) {
        em.refresh(client); // relit depuis la base
    }
}
```

## Pièges courants

- Croire que `refresh` enregistre : il écrase au contraire les modifications en mémoire.
- Croire une entité toujours à jour : une autre transaction a pu changer la ligne.

## À retenir

- Écrase la copie locale
- N'enregistre rien
