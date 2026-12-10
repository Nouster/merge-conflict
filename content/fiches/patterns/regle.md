---
mot: REGLE
titre: Règle de grammaire (Interprète)
niveau: 3
voir_aussi: [INTERPRETE, JETON, OPERANDE, NOEUD]
docs:
  - titre: Wikipédia – Interpréteur (patron de conception)
    url: https://fr.wikipedia.org/wiki/Interpr%C3%A9teur_(patron_de_conception)
defis:
  - affirmation: "L'Interprète convient bien à un langage complet comme Java."
    reponse: faux
    explication: "Il convient aux petits langages ; au-delà, on utilise un générateur d'analyseur."
    phrase: "L'Interprète convient aux petits langages."
  - affirmation: "Dans l'Interprète, chaque règle de la grammaire devient une classe."
    reponse: vrai
    explication: "`Addition`, `Nombre`, `Variable`…"
    phrase: "Chaque règle de la grammaire devient une classe."
---

## Définition

L'Interprète représente un **petit langage** (formules, filtres, règles de calcul) : chaque **règle de grammaire** devient une **classe**, et une phrase devient un arbre d'objets qu'on évalue. Il ne convient qu'aux grammaires simples.

## Analogie

Les règles d'un jeu de société : chaque règle dit comment lire une situation et ce qu'elle rapporte.

## En Java

```java
interface Expr { int eval(); }

// Une classe par règle : expr := nombre | expr "+" expr | expr "*" expr
record Nombre(int n) implements Expr { public int eval() { return n; } }
record Plus(Expr g, Expr d) implements Expr { public int eval() { return g.eval() + d.eval(); } }
record Fois(Expr g, Expr d) implements Expr { public int eval() { return g.eval() * d.eval(); } }

// (2 + 3) * 4
// new Fois(new Plus(new Nombre(2), new Nombre(3)), new Nombre(4)).eval() == 20
```

## Pièges courants

- Écrire un Interprète pour une grammaire complexe : les classes se multiplient.
- Mélanger la lecture du texte et l'évaluation de l'arbre dans les mêmes classes.

## À retenir

- Chaque règle de la grammaire devient une classe.
- L'Interprète convient aux petits langages.
