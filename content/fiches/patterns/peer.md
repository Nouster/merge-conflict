---
mot: "PEER"
titre: "Pair"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "En pair-à-pair, chaque nœud sert et demande."
    reponse: vrai
    explication: "Les rôles sont égaux."
    phrase: "Pas de hiérarchie."
  - affirmation: "Un pair est toujours un serveur central."
    reponse: faux
    explication: "Tous sont égaux."
    phrase: "Supposer un pair toujours disponible."
---

## Définition

Un **pair** est un participant **de même rang**, sans chef central.

## Analogie

Des voisins qui s'entraident directement.

## En Java

```java
interface Peer { void receive(String message); }
class Node implements Peer {
    public void receive(String m) { }   // chacun peut envoyer et recevoir
}
```

## Pièges courants

- Supposer un pair toujours disponible.
- Créer un maillage complet ingérable.

## À retenir

- Pas de hiérarchie.
- Chacun donne et reçoit.
