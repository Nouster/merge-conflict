---
mot: NOTIFY
titre: "notify"
niveau: 3
voir_aussi: [WAIT, MONITOR]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`notifyAll` réveille tous les fils en attente."
    reponse: vrai
    explication: "C'est son nom."
    phrase: "Toujours dans `synchronized`."
  - affirmation: "`notify` libère aussitôt le verrou."
    reponse: faux
    explication: "Le verrou est libéré à la sortie du bloc."
    phrase: "Appeler `notify` sans tenir le verrou."
---

## Définition

`notify` **réveille un fil en attente** sur le même verrou ; `notifyAll` les réveille tous.

## Analogie

Appeler le prochain numéro.

## En Java

```java
class Boite {
  private boolean pret;
  synchronized void livrer() { pret = true; notifyAll(); }
}
```

## Pièges courants

- Appeler `notify` sans tenir le verrou.
- Choisir `notify` quand plusieurs conditions coexistent.

## À retenir

- Toujours dans `synchronized`.
- `notifyAll` est plus sûr.
