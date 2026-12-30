---
mot: "PATTERN"
titre: "Patron"
niveau: 1
voir_aussi: ["ACTOR", "GOF", "ROLE"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un patron s'adapte au contexte du projet."
    reponse: vrai
    explication: "Il n'est pas un composant prêt à l'emploi."
    phrase: "Un patron répond à un problème précis."
  - affirmation: "Plus un code contient de patrons, meilleur il est."
    reponse: faux
    explication: "Un patron inutile ajoute de la complexité."
    phrase: "Appliquer un patron parce qu'on vient de le découvrir."
---

## Définition

Un **patron de conception** est une **solution type à un problème récurrent**, avec un nom. C'est une idée à adapter, pas du code à copier.

## Analogie

Une recette de base de pâte : on l'ajuste à chaque plat.

## En Java

```java
interface Greeting { String greet(String name); }   // le rôle défini par le patron
class Polite implements Greeting {
    public String greet(String name) { return "Bonjour " + name; }
}
```

## Pièges courants

- Appliquer un patron parce qu'on vient de le découvrir.
- Le recopier sans tenir compte du contexte.

## À retenir

- Un patron répond à un problème précis.
- Son nom sert de vocabulaire commun.
