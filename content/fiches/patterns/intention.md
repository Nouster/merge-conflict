---
mot: INTENTION
titre: Intention d'un patron
niveau: 1
voir_aussi: [PATRON, PROBLEME, SOLUTION, CATALOGUE]
docs:
  - titre: Refactoring.Guru – Qu'est-ce qu'un patron de conception ?
    url: https://refactoring.guru/fr/design-patterns/what-is-pattern
defis:
  - affirmation: "Deux patrons au code identique sont forcément le même patron."
    reponse: faux
    explication: "Proxy et Décorateur ont la même forme mais pas la même intention."
    phrase: "Deux patrons de même forme se distinguent par leur intention."
  - affirmation: "L'intention dit en une phrase à quoi sert un patron."
    reponse: vrai
    explication: "C'est la première rubrique du GoF."
    phrase: "L'intention dit en une phrase à quoi sert un patron."
---

## Définition

L'**intention** est la première rubrique de chaque patron dans le livre du GoF : **une phrase** qui dit à quoi il sert. Elle permet de choisir le bon patron, et de distinguer deux patrons dont le code se ressemble.

## Analogie

Le panneau à l'entrée d'une salle : avant d'entrer, tu sais à quoi elle sert.

## En Java

```java
interface Image { void afficher(); }

// Proxy : intention « contrôler l'accès » (créer l'image au premier affichage)
class ImageProxy implements Image {
    private Image reelle;
    public void afficher() {
        if (reelle == null) reelle = () -> System.out.println("image");
        reelle.afficher();
    }
}

// Décorateur : même forme, intention « ajouter quelque chose » (un cadre)
class ImageEncadree implements Image {
    private final Image image;
    ImageEncadree(Image image) { this.image = image; }
    public void afficher() { System.out.println("[cadre]"); image.afficher(); }
}
```

## Pièges courants

- Choisir un patron d'après la forme de son diagramme plutôt que d'après ce qu'il cherche à faire.
- Appliquer un patron sans pouvoir dire en une phrase ce qu'il apporte ici.

## À retenir

- L'intention dit en une phrase à quoi sert un patron.
- Deux patrons de même forme se distinguent par leur intention.
