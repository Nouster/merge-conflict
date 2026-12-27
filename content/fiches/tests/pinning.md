---
mot: PINNING
titre: "Épinglage (thread ou certificat)"
niveau: 3
voir_aussi: [THREAD, SYNC, BLOCKER, HTTP]
docs:
  - titre: "JDK – Virtual Threads"
    url: https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html
defis:
  - affirmation: "Un certificat épinglé fait échouer un proxy de test."
    reponse: vrai
    explication: "L'application rejette son certificat."
    phrase: "Un certificat épinglé fait échouer un proxy de test."
  - affirmation: "`synchronized` se comporte pareil avec les threads virtuels dans toutes les versions."
    reponse: faux
    explication: "Java 24 a changé cela."
    phrase: "Penser que le comportement de `synchronized` est identique dans toutes les versions de Java."
---

## Définition

Le pinning, c'est **rester attaché à quelque chose** : un thread virtuel collé à son porteur, ou une application qui n'accepte qu'un certificat précis.

## Analogie

Un passager qui garde son siège pendant l'escale : personne d'autre ne peut l'utiliser.

## En pratique

```bash
# Java 21 : trouver les threads virtuels épinglés
java -Djdk.tracePinnedThreads=full -jar app.jar

# événement JFR correspondant
jfr print --events jdk.VirtualThreadPinned rec.jfr
```

## Pièges courants

- Penser que le comportement de `synchronized` est identique dans toutes les versions de Java.
- Épingler un certificat sans prévoir son renouvellement.

## À retenir

- En Java 21, bloquer dans `synchronized` retient le porteur.
- Un certificat épinglé fait échouer un proxy de test.
