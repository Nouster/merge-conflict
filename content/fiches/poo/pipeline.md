---
mot: PIPELINE
titre: "Pipeline de flux"
niveau: 3
voir_aussi: [STREAM, TERMINAL]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "Sans opération terminale, rien ne s'exécute."
    reponse: vrai
    explication: "C'est la paresse des flux."
    phrase: "Source, étapes, fin."
  - affirmation: "Un flux peut servir deux fois."
    reponse: faux
    explication: "Il se consomme une seule fois."
    phrase: "Oublier l'opération terminale."
---

## Définition

Un pipeline enchaîne **une source, des étapes intermédiaires et une opération terminale**.

## Analogie

Une chaîne de montage.

## En Java

```java
class Exemple {
  void exemple() {
    var r = java.util.stream.Stream.of("b", "a").sorted().map(String::toUpperCase).toList();
  }
}
```

## Pièges courants

- Oublier l'opération terminale.
- Réutiliser un flux déjà consommé.

## À retenir

- Source, étapes, fin.
- Les étapes sont paresseuses.
