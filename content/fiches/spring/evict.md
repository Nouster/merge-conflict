---
mot: EVICT
titre: "@CacheEvict"
niveau: 3
voir_aussi: ["STALE", "MAXSIZE"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "@CacheEvict retire une entrée du cache sans toucher à la base."
    reponse: vrai
    explication: "Seule la copie en cache est retirée."
    phrase: "Retirer une entrée périmée"
  - affirmation: "@CacheEvict ajoute toujours une nouvelle entrée au cache."
    reponse: faux
    explication: "Son rôle est de retirer des entrées."
    phrase: "Évincer supprime la donnée en base"
---

## Définition

Annotation qui **retire une entrée** du cache, par exemple après une modification.

## Analogie

Comme jeter une photo périmée d'un album pour ne garder que la bonne.

## En Java

```java
@CacheEvict(value = "users", key = "#id") // retire l'entrée
public void supprimer(long id) { }
```

## Pièges courants

- Évincer supprime la donnée en base
- @CacheEvict ajoute une entrée au cache

## À retenir

- Retirer une entrée périmée
- allEntries vide tout le cache
