---
mot: "LONG"
titre: "Trop long"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une méthode courte bien nommée se lit d'un coup d'œil."
    reponse: vrai
    explication: "Le nom dit l'intention."
    phrase: "Une méthode, une chose."
  - affirmation: "Une méthode de 500 lignes est plus facile à tester."
    reponse: faux
    explication: "Elle a trop de chemins."
    phrase: "Découper selon le nombre de lignes seulement."
---

## Définition

Une méthode **trop longue** fait **plusieurs choses** et se comprend mal.

## Analogie

Une phrase qui ne finit jamais.

## En Java

```java
class Order {
    void process() { validate(); pay(); ship(); }   // découpée
    void validate() { }
    void pay() { }
    void ship() { }
}
```

## Pièges courants

- Découper selon le nombre de lignes seulement.
- Extraire des noms vagues.

## À retenir

- Une méthode, une chose.
- Extraire réduit la longueur.
