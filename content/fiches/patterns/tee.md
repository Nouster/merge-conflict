---
mot: "TEE"
titre: "Té"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "En shell, `tee` écrit à l'écran et dans un fichier."
    reponse: vrai
    explication: "Les deux à la fois."
    phrase: "Deux destinations."
  - affirmation: "`tee` supprime la sortie standard."
    reponse: faux
    explication: "Il la garde."
    phrase: "Ignorer l'erreur d'une des sorties."
---

## Définition

`tee` **duplique un flux** vers deux sorties.

## Analogie

Un raccord en T.

## En Java

```java
class Tee {
    void write(String s, java.util.function.Consumer<String> a, java.util.function.Consumer<String> b) {
        a.accept(s); b.accept(s);   // deux destinations
    }
}
```

## Pièges courants

- Ignorer l'erreur d'une des sorties.
- Écraser un fichier par mégarde.

## À retenir

- Deux destinations.
- `tee -a` ajoute.
