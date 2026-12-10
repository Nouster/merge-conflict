---
mot: UNIFORME
titre: Traitement uniforme
niveau: 2
voir_aussi: [COMPOSITE, FEUILLE, NOEUD]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Avec un Composite, le client teste si l'élément est un fichier ou un dossier."
    reponse: faux
    explication: "Il appelle la même méthode sur les deux."
    phrase: "Le client appelle la même méthode sur une feuille et sur un groupe."
  - affirmation: "Un traitement uniforme évite les `instanceof` dans le code client."
    reponse: vrai
    explication: "La méthode est la même pour tous les nœuds."
    phrase: "Un traitement uniforme évite les `instanceof` dans le client."
---

## Définition

Le Composite permet un traitement **uniforme** : le client appelle **la même méthode** sur une feuille et sur un groupe, sans savoir lequel il a. C'est chaque objet qui sait comment répondre.

## Analogie

Une télécommande universelle : le même bouton « marche » pour la télé seule ou pour toute la chaîne hi-fi.

## En Java

```java
import java.util.List;

interface Forme { void dessiner(); }

record Cercle() implements Forme { public void dessiner() { System.out.println("cercle"); } }

record Groupe(List<Forme> formes) implements Forme {
    public void dessiner() { formes.forEach(Forme::dessiner); }
}

class Editeur {
    static void toutDessiner(List<Forme> calque) {
        for (Forme f : calque) f.dessiner();   // cercle ou groupe : même appel
    }
}
```

## Pièges courants

- Tester le type de chaque élément avec `instanceof` dans le client.
- Mettre dans l'interface commune des méthodes qui n'ont pas de sens pour une feuille.

## À retenir

- Le client appelle la même méthode sur une feuille et sur un groupe.
- Un traitement uniforme évite les `instanceof` dans le client.
