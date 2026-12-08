---
mot: INTERPRETE
titre: Interprète
niveau: 3
voir_aussi: [VISITEUR, COMPOSITE, ARCHITECTURE]
docs:
  - titre: Wikipedia – Interpreter pattern
    url: https://en.wikipedia.org/wiki/Interpreter_pattern
defis:
  - affirmation: "Pour un langage complexe, un vrai analyseur comme ANTLR vaut mieux qu'un Interprète."
    reponse: vrai
    explication: "Le patron est réservé aux petits langages."
    phrase: "L'utiliser pour un langage complexe : un vrai analyseur (ANTLR) est plus adapté."
  - affirmation: "Le patron Interprète n'a rien à voir avec le Composite."
    reponse: faux
    explication: "C'est un arbre d'objets, proche du Composite."
    phrase: "Proche du Composite."
---

## Définition

Le patron **Interprète** représente les phrases d'un **petit langage** sous forme d'**arbre d'objets**, et donne à chaque nœud une méthode `evaluer`. Une expression comme `(2 + 3) × 4` devient un arbre de nombres et d'opérations. On l'utilise pour des règles métier, des filtres ou des calculatrices.

## Analogie

Une partition de musique : chaque symbole a un sens précis, et le musicien « évalue » la partition note après note pour produire la mélodie.

## En Java

```java
interface Expression {
    int evaluer();
}

record Nombre(int valeur) implements Expression {
    public int evaluer() { return valeur; }
}

record Addition(Expression gauche, Expression droite) implements Expression {
    public int evaluer() { return gauche.evaluer() + droite.evaluer(); }
}

record Multiplication(Expression gauche, Expression droite) implements Expression {
    public int evaluer() { return gauche.evaluer() * droite.evaluer(); }
}

class Demo {
    static int calcul() {
        // (2 + 3) × 4
        Expression e = new Multiplication(new Addition(new Nombre(2), new Nombre(3)), new Nombre(4));
        return e.evaluer();   // 20
    }
}
```

## Pièges courants

- L'utiliser pour un langage complexe : un vrai analyseur (ANTLR) est plus adapté.
- Mélanger l'analyse du texte et l'évaluation dans les mêmes classes.
- Oublier les cas d'erreur (division par zéro, variable inconnue).

## À retenir

- Un arbre d'objets, chacun sait s'évaluer.
- Proche du Composite.
- Réservé aux petits langages.
