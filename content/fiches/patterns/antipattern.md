---
mot: ANTIPATTERN
titre: Anti-patron
niveau: 1
voir_aussi: [PATRON, SPAGHETTI, MARTEAU, DETTE]
docs:
  - titre: Wikipédia – Antipattern
    url: https://fr.wikipedia.org/wiki/Antipattern
defis:
  - affirmation: "Un anti-patron est simplement un bug."
    reponse: faux
    explication: "C'est une mauvaise solution qui revient souvent, et qui semble bonne au départ."
    phrase: "Un anti-patron est une mauvaise solution qui revient souvent."
  - affirmation: "Un anti-patron a souvent une solution connue pour en sortir."
    reponse: vrai
    explication: "Comme un patron, il est décrit et nommé."
    phrase: "Nommer un anti-patron aide à le repérer et à en sortir."
---

## Définition

Un **anti-patron** est une **mauvaise solution qui revient souvent** : elle semble bonne sur le moment, puis coûte cher (code spaghetti, marteau doré, objet qui fait tout). Le nommer aide à le **repérer** et à en sortir.

## Analogie

Un raccourci à travers champ : plus court sur la carte, mais on s'embourbe à chaque fois.

## En Java

```java
// Anti-patron « objet Dieu » : une classe qui fait tout
class Application {
    void afficher() {}
    void calculerTva() {}
    void envoyerEmail() {}
    void sauverEnBase() {}
    // … et 200 autres méthodes : impossible à tester ou à modifier sans risque
}
```

## Pièges courants

- Croire qu'un anti-patron est un bug : le code marche, mais il coûte cher à faire évoluer.
- Le reconnaître et le laisser grossir « parce que ça marche ».

## À retenir

- Un anti-patron est une mauvaise solution qui revient souvent.
- Nommer un anti-patron aide à le repérer et à en sortir.
