---
mot: "LASAGNA"
titre: "Code lasagnes"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Des couches qui ne font que relayer compliquent la lecture."
    reponse: vrai
    explication: "Elles n'apportent rien."
    phrase: "Chaque couche doit apporter quelque chose."
  - affirmation: "Ajouter des couches améliore toujours la conception."
    reponse: faux
    explication: "Cela peut l'alourdir."
    phrase: "Ajouter une couche « au cas où »."
---

## Définition

Le **code lasagnes** empile **trop de couches** qui ne font que se relayer.

## Analogie

Traverser dix bureaux pour obtenir une signature.

## En Java

```java
class Dao { String find() { return "x"; } }
class Manager { Dao dao = new Dao(); String find() { return dao.find(); } }   // simple relais
class Facade { Manager m = new Manager(); String find() { return m.find(); } }
```

## Pièges courants

- Ajouter une couche « au cas où ».
- Croire que plus de couches rend toujours le code propre.

## À retenir

- Chaque couche doit apporter quelque chose.
- Un relais pur se supprime.
