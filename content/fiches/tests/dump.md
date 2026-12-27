---
mot: DUMP
titre: "Dump (image de l'état)"
niveau: 3
voir_aussi: [HEAP, MEMORY, STACKTRACE, THREAD]
docs:
  - titre: "Oracle – jcmd"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html
defis:
  - affirmation: "Un dump du tas peut contenir des secrets."
    reponse: vrai
    explication: "La mémoire contient les chaînes en clair."
    phrase: "Partager un dump du tas sans penser aux secrets qu'il contient."
  - affirmation: "Un seul dump de threads suffit toujours pour conclure."
    reponse: faux
    explication: "On en compare plusieurs."
    phrase: "Tirer une conclusion d'un seul dump de threads."
---

## Définition

Un dump est **une photo de l'état d'un programme à un instant** : piles des threads ou contenu du tas. On l'analyse après coup.

## Analogie

La photo d'une scène d'accident : figée, mais riche en indices.

## En pratique

```bash
jcmd -l                                   # liste les JVM
jcmd 4242 Thread.print                    # piles des threads
jcmd 4242 GC.heap_dump heap.hprof         # photo du tas
jcmd 4242 Thread.dump_to_file threads.txt # inclut les threads virtuels
```

## Pièges courants

- Partager un dump du tas sans penser aux secrets qu'il contient.
- Tirer une conclusion d'un seul dump de threads.

## À retenir

- Un dump de threads montre qui attend quoi.
- Un dump du tas montre qui occupe la mémoire.
