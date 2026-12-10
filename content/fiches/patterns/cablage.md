---
mot: CABLAGE
titre: Câblage (wiring)
niveau: 3
voir_aussi: [INJECTION, SPRING, BEAN]
docs:
  - titre: Spring – Dependencies
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies.html
defis:
  - affirmation: "Le câblage doit être réparti dans toutes les classes de l'application."
    reponse: faux
    explication: "On le regroupe à un seul endroit, au démarrage."
    phrase: "Le câblage se regroupe à un seul endroit, au démarrage."
  - affirmation: "Spring peut faire le câblage tout seul en lisant les constructeurs."
    reponse: vrai
    explication: "C'est l'autowiring."
    phrase: "Spring peut câbler tout seul en lisant les constructeurs."
---

## Définition

Le **câblage** (*wiring*) relie les objets entre eux au **démarrage** : quelle classe reçoit quelle implémentation. On peut le faire **à la main** dans `main`, ou laisser un conteneur comme Spring le faire en lisant les constructeurs.

## Analogie

Brancher une chaîne hi-fi : une fois les câbles posés, chaque appareil fait son travail sans savoir d'où vient le son.

## En Java

```java
interface Depot { void sauver(String s); }
class DepotMemoire implements Depot { public void sauver(String s) {} }
class Service { final Depot depot; Service(Depot d) { depot = d; } }
class Controleur { final Service service; Controleur(Service s) { service = s; } }

class Application {
    public static void main(String[] args) {
        // câblage à la main, au même endroit : ce que Spring fait automatiquement
        Controleur c = new Controleur(new Service(new DepotMemoire()));
    }
}
```

## Pièges courants

- Faire des `new` de services un peu partout : le câblage est éparpillé.
- Croire qu'il faut un framework : un câblage à la main dans `main` marche très bien.

## À retenir

- Le câblage se regroupe à un seul endroit, au démarrage.
- Spring peut câbler tout seul en lisant les constructeurs.
