---
mot: HEAP
titre: "Heap (tas)"
niveau: 3
voir_aussi: ["CDS", "PREFIXES"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Les objets créés avec new vivent dans le tas."
    reponse: vrai
    explication: "Le ramasse-miettes nettoie ce qui n'est plus référencé."
    phrase: "Les objets vivent dans le tas"
  - affirmation: "En Java, le développeur libère le tas à la main."
    reponse: faux
    explication: "Le ramasse-miettes s'en charge."
    phrase: "Vouloir libérer la mémoire à la main : le ramasse-miettes s'en charge."
---

## Définition

Zone mémoire de la JVM où sont créés les **objets**, partagée par tous les threads.

## Analogie

Comme un grand entrepôt commun où chacun dépose ses cartons.

## En pratique

```text
java.lang.OutOfMemoryError: Java heap space
    at com.exemple.Cache.add(Cache.java:42)
```

## Pièges courants

- Confondre tas et pile : le tas contient les objets, la pile les appels en cours.
- Vouloir libérer la mémoire à la main : le ramasse-miettes s'en charge.

## À retenir

- Les objets vivent dans le tas
- -Xmx fixe sa taille maximale
