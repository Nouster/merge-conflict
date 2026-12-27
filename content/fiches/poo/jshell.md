---
mot: JSHELL
titre: "JShell"
niveau: 3
voir_aussi: [JDK, JAVA]
docs:
  - titre: "The jdb Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html
defis:
  - affirmation: "JShell évalue du Java ligne par ligne."
    reponse: vrai
    explication: "C'est une boucle REPL."
    phrase: "Sans classe ni `main`."
  - affirmation: "JShell exige une classe `Main`."
    reponse: faux
    explication: "Il n'en exige pas."
    phrase: "Croire qu'il remplace un projet."
---

## Définition

JShell est **l'invite interactive** du JDK pour essayer du Java sans programme complet.

## Analogie

Un brouillon qui répond aussitôt.

## En pratique

```bash
echo 'int x = 2 + 2;' | jshell -q
```

## Pièges courants

- Croire qu'il remplace un projet.
- Oublier qu'il date de Java 9.

## À retenir

- Sans classe ni `main`.
- Idéal pour tester une ligne.
