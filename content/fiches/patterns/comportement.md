---
mot: COMPORTEMENT
titre: Patrons de comportement
niveau: 3
voir_aussi: [CREATION, STRUCTURE, STRATEGIE, OBSERVATEUR]
docs:
  - titre: Refactoring.Guru – Patrons comportementaux
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Les patrons de comportement servent à créer des objets."
    reponse: faux
    explication: "Ça, c'est la famille création."
    phrase: "Création, structure, comportement : les trois familles du GoF."
  - affirmation: "Observateur, Stratégie, Commande et Visiteur sont des patrons de comportement."
    reponse: vrai
    explication: "Ils répartissent les responsabilités entre objets."
    phrase: "Les patrons de comportement répartissent les responsabilités entre objets."
---

## Définition

La famille **comportement** est l'une des trois du GoF, avec création et structure. Ses patrons organisent **qui fait quoi** et **comment les objets communiquent** : Stratégie, Observateur, Commande, État, Visiteur, Chaîne de responsabilité, Memento, Méthode modèle…

## Analogie

Dans une équipe : la création, c'est recruter ; la structure, c'est l'organigramme ; le comportement, c'est qui fait quoi et qui prévient qui.

## En Java

```java
// Comportement : qui décide, qui prévient, qui fait le travail
interface Regle { boolean accepte(int note); }                  // Stratégie
interface Abonne { void prevenir(String message); }             // Observateur

class Correcteur {
    private final Regle regle;
    private final Abonne parent;
    Correcteur(Regle r, Abonne a) { regle = r; parent = a; }
    void corriger(int note) {
        if (!regle.accepte(note)) parent.prevenir("note faible : " + note);
    }
}
```

## Pièges courants

- Ranger un patron dans la mauvaise famille : créer, assembler et répartir les rôles sont trois buts différents.
- Croire qu'un patron de comportement ajoute des fonctionnalités : il répartit les responsabilités.

## À retenir

- Création, structure, comportement : les trois familles du GoF.
- Les patrons de comportement répartissent les responsabilités entre objets.
