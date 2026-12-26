---
mot: "DECOUPLE"
titre: "Découpler"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Découpler permet de remplacer une partie par une autre."
    reponse: vrai
    explication: "L'interface reste."
    phrase: "Une interface sépare les deux côtés."
  - affirmation: "Découpler supprime toute communication."
    reponse: faux
    explication: "Il la fait passer par un contrat."
    phrase: "Découpler des parties qui changent toujours ensemble."
---

## Définition

**Découpler**, c'est **réduire les liens** entre deux parties pour que chacune change seule.

## Analogie

Remplacer un fil soudé par une prise.

## En Java

```java
interface Notifier { void notify(String text); }
class Order {
    void confirm(Notifier n) { n.notify("ok"); }   // ignore qui envoie
}
```

## Pièges courants

- Découpler des parties qui changent toujours ensemble.
- Cacher le couplage derrière un singleton.

## À retenir

- Une interface sépare les deux côtés.
- Chaque partie se teste seule.
