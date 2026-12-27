---
mot: "NOTIFY"
titre: "notify"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La condition doit être revérifiée après le réveil."
    reponse: vrai
    explication: "Réveils parasites."
    phrase: "`notifyAll` par prudence."
  - affirmation: "`wait` peut s'appeler sans moniteur."
    reponse: faux
    explication: "Il faut le détenir."
    phrase: "Appeler `notify` hors `synchronized`."
---

## Définition

`notifyAll` **réveille les threads** en attente sur un moniteur.

## Analogie

La cloche de la récréation.

## En Java

```java
class Gate { boolean open; synchronized void open() { open = true; notifyAll(); } synchronized void pass() throws InterruptedException { while (!open) wait(); } }
```

## Pièges courants

- Appeler `notify` hors `synchronized`.
- Attendre sans boucle.

## À retenir

- `notifyAll` par prudence.
- `wait` en boucle.
