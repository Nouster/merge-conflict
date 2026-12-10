---
mot: GARDIEN
titre: Gardien (Memento)
niveau: 3
voir_aussi: [MEMENTO, HISTORIQUE, COPIE]
docs:
  - titre: Refactoring.Guru – Mémento
    url: https://refactoring.guru/fr/design-patterns/memento
defis:
  - affirmation: "Le gardien peut modifier le contenu d'un memento."
    reponse: faux
    explication: "Il le garde sans jamais regarder dedans."
    phrase: "Le gardien garde les mementos sans regarder dedans."
  - affirmation: "L'historique des Ctrl+Z est un gardien de mementos."
    reponse: vrai
    explication: "Il empile les sauvegardes."
    phrase: "L'historique des Ctrl+Z est un gardien de mementos."
---

## Définition

Dans le Memento, le **gardien** (*caretaker*) **conserve** les sauvegardes et décide **quand** restaurer, mais ne lit ni ne modifie leur contenu. Seul l'objet d'origine sait les créer et les relire : l'encapsulation est préservée.

## Analogie

La consigne d'une gare : on y dépose une valise fermée, l'employé la garde sans l'ouvrir.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

class Editeur {
    private String texte = "";
    record Memento(String texte) {}                     // seul l'éditeur sait le lire
    Memento sauver() { return new Memento(texte); }
    void restaurer(Memento m) { texte = m.texte(); }
    void ecrire(String s) { texte += s; }
}

class Gardien {
    private final Deque<Editeur.Memento> pile = new ArrayDeque<>();
    void garder(Editeur.Memento m) { pile.push(m); }   // garde sans regarder dedans
    Editeur.Memento reprendre() { return pile.pop(); }
}
```

## Pièges courants

- Donner au gardien accès aux champs du memento : l'encapsulation est cassée.
- Garder des milliers de mementos complets sans penser à la mémoire.

## À retenir

- Le gardien garde les mementos sans regarder dedans.
- L'historique des Ctrl+Z est un gardien de mementos.
