---
mot: FIRST
titre: "First"
niveau: 2
voir_aussi: [STREAM, SORT]
docs:
  - titre: "Javadoc – Stream (Oracle)"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html
defis:
  - affirmation: "findFirst renvoie null quand le flux est vide."
    reponse: faux
    explication: "Il renvoie un Optional vide, ce qui évite les null."
    phrase: "findFirst renvoie un Optional vide si le flux est vide, jamais null."
  - affirmation: "findFirst s'arrête dès qu'il trouve un élément, sans traiter les suivants."
    reponse: vrai
    explication: "Le flux est paresseux : les éléments suivants ne sont pas consommés."
    phrase: "findFirst s'arrête au premier élément : les suivants ne sont pas traités."
---

## Définition

Dans l'API Stream de Java, **findFirst()** renvoie le premier élément d'un flux, enveloppé dans un Optional.

## Analogie

Demander le premier de la file : on n'attend pas que tout le monde soit passé.

## En pratique

```text
Optional<String> premier = List.of("a", "b").stream()
    .findFirst();
```

## Pièges courants

- findFirst renvoie un Optional vide si le flux est vide, jamais null.
- findFirst s'arrête au premier élément : les suivants ne sont pas traités.

## À retenir

- findFirst = premier élément, dans un Optional.
- Sur un flux parallèle, findAny peut aller plus vite.
