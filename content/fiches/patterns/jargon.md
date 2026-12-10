---
mot: JARGON
titre: Vocabulaire commun
niveau: 1
voir_aussi: [PATRON, GOF, OBSERVATEUR]
docs:
  - titre: Refactoring.Guru – Pourquoi apprendre les patrons ?
    url: https://refactoring.guru/fr/design-patterns/why-learn-patterns
defis:
  - affirmation: "Nommer un patron dans une classe ne sert à rien."
    reponse: faux
    explication: "Le nom dit tout de suite au lecteur comment elle marche."
    phrase: "Le nom d'un patron dit au lecteur comment le code marche."
  - affirmation: "Dire « ici, un Observateur » remplace une longue explication."
    reponse: vrai
    explication: "Toute l'équipe partage le même sens."
    phrase: "Un mot de patron remplace une longue explication."
---

## Définition

Les patrons donnent aux développeurs un **vocabulaire commun** : un seul mot (« Fabrique », « Observateur ») décrit toute une organisation de classes. On se comprend plus vite en réunion et en revue de code.

## Analogie

Les termes d'un sport : « hors-jeu » dit en un mot ce qu'il faudrait une phrase pour expliquer.

## En Java

```java
// Le nom de la classe annonce le patron : le lecteur sait à quoi s'attendre
interface ConnexionFabrique { AutoCloseable ouvrir(); }

class ObservateurStock {
    void miseAJour(String produit, int quantite) {
        System.out.println(produit + " : " + quantite);
    }
}
```

## Pièges courants

- Utiliser un nom de patron pour une classe qui ne l'applique pas : le lecteur est trompé.
- Parler en noms de patrons à quelqu'un qui ne les connaît pas, sans expliquer.

## À retenir

- Le nom d'un patron dit au lecteur comment le code marche.
- Un mot de patron remplace une longue explication.
