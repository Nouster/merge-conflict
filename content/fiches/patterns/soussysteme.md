---
mot: SOUSSYSTEME
titre: Sous-système
niveau: 2
voir_aussi: [FACADE, MASQUER, ORCHESTRER]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Une façade interdit d'utiliser directement les classes du sous-système."
    reponse: faux
    explication: "Elle offre un raccourci ; l'accès direct reste possible."
    phrase: "La façade offre un raccourci ; l'accès direct reste possible."
  - affirmation: "Un sous-système est un groupe de classes qui travaillent ensemble."
    reponse: vrai
    explication: "Comme le décodage, le son et l'image d'un lecteur vidéo."
    phrase: "Un sous-système est un groupe de classes qui travaillent ensemble."
---

## Définition

Un **sous-système** est un **groupe de classes** qui travaillent ensemble pour une tâche : le décodage, le son et l'affichage d'un lecteur vidéo. Utilisé directement, il demande de connaître beaucoup de classes ; une **façade** le cache derrière une porte simple.

## Analogie

La cuisine d'un restaurant : cuisiniers, fours, plonge. Le client, lui, ne voit que le serveur.

## En Java

```java
// Le sous-système : trois classes qui doivent être appelées dans l'ordre
class Decodeur { byte[] decoder(String fichier) { return new byte[0]; } }
class Son { void jouer(byte[] donnees) {} }
class Ecran { void afficher(byte[] donnees) {} }

class Lecteur {   // la façade
    void jouer(String fichier) {
        byte[] d = new Decodeur().decoder(fichier);
        new Son().jouer(d);
        new Ecran().afficher(d);
    }
}
```

## Pièges courants

- Faire dépendre le sous-système de sa façade : c'est la façade qui dépend de lui.
- Croire que la façade interdit l'accès direct : elle offre seulement un raccourci.

## À retenir

- Un sous-système est un groupe de classes qui travaillent ensemble.
- La façade offre un raccourci ; l'accès direct reste possible.
