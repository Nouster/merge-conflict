---
mot: "SCOPE"
titre: "Portée"
niveau: 1
voir_aussi: ["ENUM", "VOID", "OBJECT"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une variable locale disparaît à la sortie de son bloc."
    reponse: vrai
    explication: "Elle n'est plus visible."
    phrase: "La portée la plus petite est la meilleure."
  - affirmation: "Une variable de boucle reste lisible après la boucle."
    reponse: faux
    explication: "Elle est limitée à la boucle."
    phrase: "Déclarer toutes les variables en champs de classe."
---

## Définition

La **portée** d'un nom est la **zone du code où il est visible**.

## Analogie

Un badge d'accès qui n'ouvre qu'un étage.

## En Java

```java
class Scope {
    void run() {
        for (int i = 0; i < 3; i++) { }   // i n'existe que dans la boucle
    }
}
```

## Pièges courants

- Déclarer toutes les variables en champs de classe.
- Masquer un champ avec une variable locale du même nom.

## À retenir

- La portée la plus petite est la meilleure.
- Un bloc `{}` en crée une.
