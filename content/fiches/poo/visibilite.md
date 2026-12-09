---
mot: "VISIBILITE"
titre: "Visibilité"
niveau: 1
voir_aussi: ["ATTRIBUT", "METHODE", "MEMBRE"]
docs:
  - titre: The Java Tutorials – Contrôler l'accès aux membres d'une classe
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
defis:
  - affirmation: "Sans mot devant, un membre est visible de partout."
    reponse: faux
    explication: "Il n'est visible que dans son package."
    phrase: "Croire que l'absence de mot rend un membre public : il est limité au package."
  - affirmation: "`private` est le niveau de visibilité le plus restreint."
    reponse: vrai
    explication: "Le membre n'est visible que dans sa classe."
    phrase: "Du plus ouvert au plus fermé : `public`, `protected`, package, `private`."
---

## Définition

La **visibilité** dit **qui peut voir un membre** : `public` (tout le monde), `protected` (package et classes filles), rien (le package), `private` (la classe seule). On réduit la visibilité par défaut.

## Analogie

Les portes d'un bâtiment : l'accueil est ouvert à tous, la salle des serveurs est réservée à l'équipe.

## En Java

```java
class Compte {
    private double solde;          // visible seulement ici
    public void deposer(double m) { solde += m; }
}
```

## Pièges courants

- Croire que l'absence de mot rend un membre public : il est limité au package.
- Tout mettre en `public` « pour que ça marche » : on expose alors ce qu'il fallait cacher.

## À retenir

- Du plus ouvert au plus fermé : `public`, `protected`, package, `private`.
- Commencer par le plus restreint.
