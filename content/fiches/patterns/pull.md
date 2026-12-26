---
mot: "PULL"
titre: "Tirer"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "En mode pull, le sujet signale puis l'observateur lit."
    reponse: vrai
    explication: "Il prend ce qu'il veut."
    phrase: "L'observateur choisit ce qu'il lit."
  - affirmation: "En mode pull, le sujet envoie toutes les données."
    reponse: faux
    explication: "C'est le mode push."
    phrase: "Exposer tout le sujet."
---

## Définition

En mode **pull**, l'observateur **va chercher** les données sur le sujet.

## Analogie

Aller chercher son colis au point relais.

## En Java

```java
class Station { int temperature() { return 21; } }
class Screen {
    void update(Station s) { int t = s.temperature(); }   // tire la donnée
}
```

## Pièges courants

- Exposer tout le sujet.
- Appeler des getters coûteux à répétition.

## À retenir

- L'observateur choisit ce qu'il lit.
- Il connaît un peu plus le sujet.
