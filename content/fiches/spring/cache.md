---
mot: CACHE
titre: Cache
niveau: 3
voir_aussi: [PROXY, TAG, PAGINATION]
docs:
  - titre: Spring Framework – Cache Abstraction
    url: https://docs.spring.io/spring-framework/reference/integration/cache.html
defis:
  - affirmation: "`@Cacheable` recalcule la méthode à chaque appel."
    reponse: faux
    explication: "Le résultat est mémorisé pour les appels suivants avec les mêmes arguments."
    phrase: "Oublier l'invalidation : le cache continue de servir l'ancienne valeur."
  - affirmation: "Sans invalidation, un cache peut servir des données périmées."
    reponse: vrai
    explication: "Il faut une expiration ou un `@CacheEvict`."
    phrase: "Prévoir expiration ou éviction."
---

## Définition

Un **cache** **mémorise le résultat d'un calcul coûteux** pour le resservir : `@Cacheable("chats")` évite de relire la base à chaque appel avec les mêmes arguments. Il faut l'activer avec `@EnableCaching`.

## Analogie

Un carnet où l'on note une réponse déjà trouvée pour ne pas refaire le calcul.

## En Java

```java
class ChatService {
    @Cacheable("chats")                  // une seule lecture pour un même id
    Chat lit(long id) { return repo.findById(id).orElseThrow(); }

    @CacheEvict("chats")                 // vide l'entrée quand elle change
    void modifie(Chat c) { repo.save(c); }
}
```

## Pièges courants

- Oublier l'invalidation : le cache continue de servir l'ancienne valeur.
- Appeler la méthode depuis la même classe : le proxy est contourné, rien n'est mis en cache.

## À retenir

- Mémorise un résultat pour les mêmes arguments.
- Prévoir expiration ou éviction.
