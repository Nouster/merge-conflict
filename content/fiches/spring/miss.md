---
mot: MISS
titre: "Cache miss"
niveau: 3
voir_aussi: ["CACHE", "HIT"]
docs:
  - titre: "Spring Framework – Cache Abstraction"
    url: https://docs.spring.io/spring-framework/reference/integration/cache.html
defis:
  - affirmation: "Après un miss, la méthode `@Cacheable` s'exécute."
    reponse: vrai
    explication: "La valeur est absente, il faut la calculer."
    phrase: "Miss = valeur absente, puis calculée et rangée."
  - affirmation: "Un miss est une erreur qui lève une exception."
    reponse: faux
    explication: "C'est un cas normal, surtout au premier appel."
    phrase: "Croire qu'un miss est une panne."
---

## Définition

Un **miss** est une recherche dans le cache qui **ne trouve rien**. La valeur est alors calculée puis rangée pour la prochaine fois.

## Analogie

Le tiroir est vide : il faut aller chercher l'objet à la cave.

## En Java

```java
@Cacheable("chats")          // exécutée seulement en cas de miss
List<String> tous() { return charger(); }
```

## Pièges courants

- Croire qu'un miss est une panne.
- Choisir une clé si précise qu'elle ne revient jamais.

## À retenir

- Miss = valeur absente, puis calculée et rangée.
- Trop de miss : le cache ne sert à rien.
