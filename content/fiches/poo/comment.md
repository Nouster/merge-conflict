---
mot: COMMENT
titre: "Commentaire"
niveau: 1
voir_aussi: [JAVADOC, CODE]
docs:
  - titre: "JLS – Lexical Structure"
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html
defis:
  - affirmation: "Un commentaire n'est pas exécuté."
    reponse: vrai
    explication: "Le compilateur l'ignore."
    phrase: "`//` pour une ligne, `/* */` pour un bloc."
  - affirmation: "Un commentaire ralentit le programme."
    reponse: faux
    explication: "Il disparaît à la compilation."
    phrase: "Paraphraser le code au lieu d'expliquer pourquoi."
---

## Définition

Un commentaire est un **texte ignoré par le compilateur**, pour expliquer le code.

## Analogie

Une note dans la marge d'un livre.

## En Java

```java
class Exemple {
  void exemple() {
    int delai = 30; // secondes : limite imposée par le partenaire
    /* bloc
       sur deux lignes */
  }
}
```

## Pièges courants

- Paraphraser le code au lieu d'expliquer pourquoi.
- Laisser un commentaire qui n'est plus vrai.

## À retenir

- `//` pour une ligne, `/* */` pour un bloc.
- `/** */` alimente la documentation.
