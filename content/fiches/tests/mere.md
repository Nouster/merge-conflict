---
mot: MERE
titre: Object Mother
niveau: 2
voir_aussi: [FIXTURE, CAS, DOUBLURE]
docs:
  - titre: Martin Fowler – Object Mother
    url: https://martinfowler.com/bliki/ObjectMother.html
defis:
  - affirmation: "Chaque test doit construire ses objets à la main, champ par champ."
    reponse: faux
    explication: "Une classe « mère » fournit des objets prêts à l'emploi."
    phrase: "Une Object Mother fournit des objets de test prêts à l'emploi."
  - affirmation: "Une Object Mother donne des noms parlants aux données : `Clients.majeur()`."
    reponse: vrai
    explication: "Le test se lit mieux."
    phrase: "Une Object Mother donne des noms parlants aux données."
---

## Définition

Une **Object Mother** est une classe qui **fabrique des objets de test** prêts à l'emploi : `Clients.majeur()`, `Commandes.payee()`. Les tests restent courts et leurs données portent un **nom parlant**.

## Analogie

Un traiteur : tu commandes « un plateau apéritif », sans détailler chaque toast.

## En Java

```java
import java.time.LocalDate;

record Client(String nom, LocalDate naissance) {}

class Clients {   // l'Object Mother
    static Client majeur() { return new Client("Ada", LocalDate.of(1990, 1, 1)); }
    static Client mineur() { return new Client("Léo", LocalDate.of(2015, 6, 1)); }
}
// Dans un test : Client c = Clients.mineur();
```

## Pièges courants

- Laisser l'Object Mother grossir jusqu'à des dizaines de variantes : on la combine alors avec un monteur.
- Cacher dans l'Object Mother une donnée importante pour le test : le lecteur ne la voit plus.

## À retenir

- Une Object Mother fournit des objets de test prêts à l'emploi.
- Une Object Mother donne des noms parlants aux données.
