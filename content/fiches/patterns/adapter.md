---
mot: "ADAPTER"
titre: "Adapter"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Adapter"
    url: https://refactoring.guru/fr/design-patterns/adapter
defis:
  - affirmation: "L'adaptateur change l'interface d'un objet existant."
    reponse: vrai
    explication: "Sans le modifier."
    phrase: "Il change l'interface."
  - affirmation: "L'adaptateur ajoute toujours un nouveau comportement métier."
    reponse: faux
    explication: "Il traduit."
    phrase: "Y ajouter des fonctions métier."
---

## Définition

L'**Adapter** fait **collaborer deux interfaces incompatibles**.

## Analogie

Un adaptateur de prise électrique.

## En Java

```java
interface Target { void send(String s); }
class Old { void transmit(String s) { } }
class Adapter implements Target {
    private final Old old = new Old();
    public void send(String s) { old.transmit(s); }   // traduit
}
```

## Pièges courants

- Y ajouter des fonctions métier.
- Confondre avec le décorateur, qui garde l'interface.

## À retenir

- Il change l'interface.
- Il n'ajoute pas de comportement.
