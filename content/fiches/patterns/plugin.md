---
mot: "PLUGIN"
titre: "Extension"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "L'hôte peut charger un plugin qu'il ne connaissait pas à sa compilation."
    reponse: vrai
    explication: "Grâce à l'interface."
    phrase: "L'hôte définit l'interface."
  - affirmation: "Un plugin exige de modifier le code de l'hôte."
    reponse: faux
    explication: "Il s'ajoute sans cela."
    phrase: "Laisser un plugin accéder à tout."
---

## Définition

Une **extension** (plugin) ajoute des fonctions **sans modifier le logiciel hôte**.

## Analogie

Un accessoire qu'on clipse sur un aspirateur.

## En Java

```java
interface Plugin { void run(); }
class Host {
    void start(java.util.List<Plugin> plugins) { plugins.forEach(Plugin::run); }   // inconnus d'avance
}
```

## Pièges courants

- Laisser un plugin accéder à tout.
- Casser le contrat à chaque version.

## À retenir

- L'hôte définit l'interface.
- Les plugins s'y conforment.
