---
mot: "DROP"
titre: "Abandonner"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Abandonner évite de saturer la mémoire."
    reponse: vrai
    explication: "Quand la perte est acceptable."
    phrase: "Jeter est un choix."
  - affirmation: "Ne rien abandonner est toujours possible."
    reponse: faux
    explication: "La mémoire est finie."
    phrase: "Perdre des données importantes en silence."
---

## Définition

**Abandonner** des éléments est une réponse à la **contre-pression**.

## Analogie

Sauter des images d'une vidéo quand le réseau sature.

## En Java

```java
class Latest {
    String last;
    void onValue(String v) { last = v; }   // les anciennes sont abandonnées
}
```

## Pièges courants

- Perdre des données importantes en silence.
- Tout garder en mémoire.

## À retenir

- Jeter est un choix.
- Il faut le mesurer.
