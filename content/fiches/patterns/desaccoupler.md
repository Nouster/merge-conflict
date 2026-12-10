---
mot: DESACCOUPLER
titre: Découpler
niveau: 1
voir_aussi: [FABRIQUE, STRATEGIE, CONCRET]
docs:
  - titre: Refactoring.Guru – Principes de conception
    url: https://refactoring.guru/fr/design-patterns/why-learn-patterns
defis:
  - affirmation: "Découpler, c'est supprimer toute dépendance entre deux classes."
    reponse: faux
    explication: "Elles dépendent encore, mais d'une interface."
    phrase: "Croire que découpler supprime toute dépendance : on dépend encore, mais d'une interface."
  - affirmation: "Deux parties découplées peuvent changer l'une sans l'autre."
    reponse: vrai
    explication: "C'est tout l'intérêt."
    phrase: "Découplées, deux parties changent l'une sans l'autre."
---

## Définition

**Découpler** deux parties du code, c'est faire en sorte qu'elles dépendent d'une **interface** plutôt que l'une de l'autre directement. On peut alors **changer l'une sans toucher l'autre**. C'est le but de la plupart des patrons.

## Analogie

Une prise électrique : n'importe quel appareil s'y branche, et on change de lampe sans refaire le câblage.

## En Java

```java
interface Envoi { void envoyer(String texte); }

class Alerte {
    private final Envoi envoi;   // dépend d'une interface, pas d'une classe e-mail ou SMS
    Alerte(Envoi envoi) { this.envoi = envoi; }
    void declencher() { envoi.envoyer("Alerte !"); }
}
```

## Pièges courants

- Croire que découpler supprime toute dépendance : on dépend encore, mais d'une interface.
- Découpler des classes qui changent toujours ensemble.

## À retenir

- Découplées, deux parties changent l'une sans l'autre.
- On découple en dépendant d'une interface.
