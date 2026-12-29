---
mot: BUILDER
titre: Builder
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Builder
  url: https://refactoring.guru/design-patterns/builder
defis:
- affirmation: La méthode build termine la construction et livre l'objet.
  reponse: vrai
  explication: build() livre l'objet terminé.
  phrase: build() livre l'objet terminé.
- affirmation: Une étape de Builder peut être chaînée même si elle ne renvoie rien.
  reponse: faux
  explication: Le chaînage des appels devient impossible.
  phrase: 'Oublier de renvoyer this : le chaînage des appels devient impossible.'
---

## Définition

Patron qui **construit un objet par étapes avant de le livrer**. Il rend lisibles les nombreux paramètres facultatifs.

## Analogie

La commande d'un sandwich : on annonce chaque ingrédient, puis on le reçoit fini.

## En Java

```java
class Repas {
    static class Builder {
        private final StringBuilder plats = new StringBuilder();
        Builder ajouter(String p) { plats.append(p); return this; } // chaînage
        String build() { return plats.toString(); }
    }
}
```

## Pièges courants

- Oublier de renvoyer this : le chaînage des appels devient impossible.
- L'employer pour deux champs obligatoires : un constructeur suffit.

## À retenir

- build() livre l'objet terminé.
- Chaque étape nomme ce qu'elle règle.
