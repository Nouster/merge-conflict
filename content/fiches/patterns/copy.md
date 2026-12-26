---
mot: "COPY"
titre: "Copie"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Prototype"
    url: https://refactoring.guru/fr/design-patterns/prototype
defis:
  - affirmation: "Une affectation d'objet ne crée pas de copie."
    reponse: vrai
    explication: "Seule la référence est copiée."
    phrase: "Affecter copie la référence."
  - affirmation: "`b = a` duplique l'objet."
    reponse: faux
    explication: "Il reste unique."
    phrase: "Croire que `=` copie un objet."
---

## Définition

Une **copie** est un **double** d'un objet ; superficielle ou profonde.

## Analogie

Une photocopie d'un document.

## En Java

```java
class Copy {
    java.util.List<String> safe(java.util.List<String> in) { return java.util.List.copyOf(in); }   // copie
}
```

## Pièges courants

- Croire que `=` copie un objet.
- Partager la liste interne.

## À retenir

- Affecter copie la référence.
- Copier protège l'état.
