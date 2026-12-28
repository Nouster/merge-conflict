---
mot: PESSIMIST
titre: "Verrouillage pessimiste"
niveau: 3
voir_aussi: ["OVERHEAD", "SHARED"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Le verrouillage pessimiste bloque la ligne dès la lecture."
    reponse: vrai
    explication: "Il suppose que les conflits sont fréquents."
    phrase: "Verrou dès la lecture"
  - affirmation: "Le verrouillage pessimiste ne bloque jamais les autres transactions."
    reponse: faux
    explication: "Il bloque justement la ligne."
    phrase: "L'utiliser partout : les autres transactions attendent."
---

## Définition

Verrou posé **dès la lecture**, qui suppose qu'un conflit d'écriture est probable.

## Analogie

Comme fermer à clé la porte du bureau dès qu'on y entre, par précaution.

## En Java

```java
interface Depot {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Compte> findById(long id);
}
```

## Pièges courants

- L'utiliser partout : les autres transactions attendent.
- Garder la transaction longue : le verrou n'est rendu qu'à la fin.

## À retenir

- Verrou dès la lecture
- Bloque les autres écritures
