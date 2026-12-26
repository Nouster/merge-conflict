---
mot: "WRAP"
titre: "Envelopper"
niveau: 1
voir_aussi: ["TARGET", "LAYER", "STACK"]
docs:
  - titre: "Refactoring.Guru – Decorator"
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "Envelopper ne modifie pas la classe enveloppée."
    reponse: vrai
    explication: "On agit autour d'elle."
    phrase: "L'objet d'origine reste intact."
  - affirmation: "Envelopper oblige à hériter de la classe."
    reponse: faux
    explication: "La composition suffit."
    phrase: "Empiler tant d'enveloppes que le débogage devient pénible."
---

## Définition

**Envelopper** un objet, c'est le **placer dans un autre** qui lui transmet les appels, pour ajouter, adapter ou contrôler.

## Analogie

Un papier cadeau autour d'une boîte : l'intérieur ne change pas.

## En Java

```java
class Wrap {
    java.util.List<String> protect(java.util.List<String> names) {
        return java.util.Collections.unmodifiableList(names);   // enveloppe en lecture seule
    }
}
```

## Pièges courants

- Empiler tant d'enveloppes que le débogage devient pénible.
- Oublier de relayer une méthode.

## À retenir

- L'objet d'origine reste intact.
- Le but distingue les patrons.
