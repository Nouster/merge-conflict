---
mot: KISS
titre: KISS
niveau: 1
voir_aussi: [YAGNI, PATRON, SPAGHETTI]
docs:
  - titre: Wikipédia – Principe KISS
    url: https://fr.wikipedia.org/wiki/Principe_KISS
defis:
  - affirmation: "Selon KISS, un patron ne se justifie que s'il simplifie."
    reponse: vrai
    explication: "Sinon, un `if` suffit."
    phrase: "Un patron seulement s'il simplifie."
  - affirmation: "Simple veut dire bâclé."
    reponse: faux
    explication: "Simple veut dire sans complication inutile."
    phrase: "Confondre simple et bâclé : simple veut dire sans complication inutile."
---

## Définition

**KISS** (*Keep It Simple, Stupid*) demande de choisir **la solution la plus simple** qui répond au besoin. Un code simple se lit, se teste et se corrige plus vite.

## Analogie

Un panneau « Sortie » : un mot, une flèche, tout le monde comprend.

## En Java

```java
class Remise {
    // Simple : une condition lisible, pas de patron Stratégie pour un seul cas
    static int appliquer(int prix, boolean client_fidele) {
        return client_fidele ? prix * 90 / 100 : prix;
    }
}
```

## Pièges courants

- Ajouter un patron « parce que c'est propre » alors qu'un `if` suffit.
- Confondre simple et bâclé : simple veut dire sans complication inutile.

## À retenir

- La solution la plus simple qui marche.
- Un patron seulement s'il simplifie.
