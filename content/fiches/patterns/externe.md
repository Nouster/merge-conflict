---
mot: EXTERNE
titre: Dépendance externe
niveau: 2
voir_aussi: [FACADE, ADAPTATEUR, PASSERELLE, HEXAGONALE]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "On peut appeler une bibliothèque externe partout dans le code sans risque."
    reponse: faux
    explication: "Le jour où elle change, il faut tout modifier."
    phrase: "On cache une dépendance externe derrière une seule classe."
  - affirmation: "Base de données, paiement et e-mail sont des dépendances externes au métier."
    reponse: vrai
    explication: "Le métier ne devrait pas en dépendre directement."
    phrase: "Base, paiement et e-mail sont externes au métier."
---

## Définition

Une dépendance **externe** est un code ou un service **qu'on ne contrôle pas** : une bibliothèque, une API de paiement, une base de données. On la cache derrière **une seule classe** (façade, adaptateur, passerelle) pour pouvoir en changer à un seul endroit.

## Analogie

Un fournisseur unique : on passe par un seul acheteur, pour pouvoir changer de fournisseur sans prévenir toute l'entreprise.

## En Java

```java
import java.util.logging.Logger;

// Le reste du code appelle Journal, jamais directement la bibliothèque externe
class Journal {
    private static final Logger externe = Logger.getLogger("app");
    static void info(String message) { externe.info(message); }
}
```

## Pièges courants

- Appeler une bibliothèque externe partout : en changer devient un chantier.
- Laisser les types de la bibliothèque externe fuir dans tout le code.

## À retenir

- On cache une dépendance externe derrière une seule classe.
- Base, paiement et e-mail sont externes au métier.
