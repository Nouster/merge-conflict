---
mot: OUTER
titre: "Classe englobante"
niveau: 2
voir_aussi: [INNER, CLASS]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Une classe interne peut lire les champs privés de l'englobante."
    reponse: vrai
    explication: "Elles forment un même ensemble."
    phrase: "La classe interne voit ses membres privés."
  - affirmation: "Une classe `static` imbriquée a toujours un objet englobant."
    reponse: faux
    explication: "Elle n'en a aucun."
    phrase: "Oublier qu'une classe interne retient son objet englobant en mémoire."
---

## Définition

La classe englobante est **celle qui contient** une classe imbriquée.

## Analogie

Une maison et la pièce qu'elle abrite.

## En Java

```java
class Liste {
  private int taille;
  class Curseur { int limite() { return taille; } } // lit un champ de l'englobante
}
```

## Pièges courants

- Oublier qu'une classe interne retient son objet englobant en mémoire.
- Imbriquer des classes sans lien logique.

## À retenir

- La classe interne voit ses membres privés.
- `static` coupe le lien avec l'instance.
