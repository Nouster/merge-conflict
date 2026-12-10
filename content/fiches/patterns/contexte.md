---
mot: CONTEXTE
titre: Contexte
niveau: 1
voir_aussi: [PROBLEME, CONSEQUENCE, ETAT]
docs:
  - titre: Refactoring.Guru – Patron État
    url: https://refactoring.guru/fr/design-patterns/state
defis:
  - affirmation: "Un patron est bon ou mauvais quel que soit le contexte."
    reponse: faux
    explication: "Le même patron peut aider ici et nuire là."
    phrase: "Un patron se juge dans son contexte."
  - affirmation: "Dans les patrons État et Stratégie, le « contexte » est l'objet qui utilise l'état ou la stratégie."
    reponse: vrai
    explication: "C'est le nom de ce rôle dans le GoF."
    phrase: "Dans État et Stratégie, le contexte est l'objet qui utilise l'état ou la stratégie."
---

## Définition

Le **contexte** désigne deux choses : la **situation** dans laquelle un patron convient (taille du projet, besoins de changement), et, dans plusieurs patrons du GoF, le **rôle** de l'objet qui utilise une stratégie ou un état.

## Analogie

Un parapluie : excellent sous la pluie, encombrant au soleil.

## En Java

```java
interface Etat { Etat suivant(); String nom(); }

class Rouge implements Etat { public Etat suivant() { return new Vert(); } public String nom() { return "rouge"; } }
class Vert implements Etat { public Etat suivant() { return new Rouge(); } public String nom() { return "vert"; } }

// Le « contexte » : il garde l'état courant et lui délègue
class Feu {
    private Etat etat = new Rouge();
    void changer() { etat = etat.suivant(); }
    String couleur() { return etat.nom(); }
}
```

## Pièges courants

- Copier un patron vu dans un gros projet dans un petit script.
- Confondre le contexte (l'objet qui utilise) et la stratégie (l'objet utilisé).

## À retenir

- Un patron se juge dans son contexte.
- Dans État et Stratégie, le contexte est l'objet qui utilise l'état ou la stratégie.
