---
mot: MONO
titre: Mono
niveau: 3
voir_aussi: [FLUX, WEBFLUX, BACKPRESSURE]
docs:
  - titre: Project Reactor – Mono
    url: https://projectreactor.io/docs/core/release/reference/coreFeatures/mono.html
defis:
  - affirmation: "Un `Mono` exécute son traitement dès qu'il est créé."
    reponse: faux
    explication: "Rien ne se passe tant qu'on ne s'y abonne pas."
    phrase: "Oublier de s'abonner : le traitement n'a jamais lieu."
  - affirmation: "Un `Mono` émet au plus une valeur."
    reponse: vrai
    explication: "Zéro ou une."
    phrase: "Zéro ou une valeur."
---

## Définition

Un **`Mono<T>`** est un **flux réactif qui émet zéro ou une valeur**, puis se termine. Comme un `Optional` qui arriverait plus tard. Rien ne s'exécute tant qu'on ne s'y abonne pas.

## Analogie

Une commande passée au restaurant : un seul plat arrivera, ou une excuse.

## En Java

```java
Mono<Chat> chat = repo.findById(3L);       // rien n'est lu tant qu'on ne s'abonne pas
chat.subscribe(c -> System.out.println(c.nom()));
```

## Pièges courants

- Oublier de s'abonner : le traitement n'a jamais lieu.
- Appeler `block()` partout : on perd l'intérêt du non-bloquant.

## À retenir

- Zéro ou une valeur.
- Paresseux : il faut s'abonner.
