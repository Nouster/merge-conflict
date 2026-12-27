---
mot: DELEGATION
titre: Délégation
niveau: 3
voir_aussi: [COMPOSITION, INHERITANCE, COHESION, MIXIN]
docs:
  - titre: Wikipédia – Delegation pattern
    url: https://en.wikipedia.org/wiki/Delegation_pattern
defis:
  - affirmation: "La délégation est une alternative souple à l'héritage."
    reponse: vrai
    explication: "On confie le travail à un composant au lieu d'hériter de lui."
    phrase: "Alternative souple à l'héritage, combinée à la composition."
  - affirmation: "Java a un mot-clé dédié à la délégation, comme Kotlin."
    reponse: faux
    explication: "Kotlin a `by` ; en Java, on l'écrit à la main."
    phrase: "Kotlin a un mot-clé dédié (`by`) ; en Java, on l'écrit à la main."
---

## Définition

La délégation consiste, pour un objet, à **confier une partie de son travail à un autre objet** qu'il possède. Au lieu d'hériter d'un comportement, on le réutilise en appelant un objet interne. C'est l'outil qui rend la composition aussi pratique que l'héritage.

## Analogie

Un chef de projet qui reçoit une demande technique la transmet au développeur compétent : le client parle au chef, le travail est fait par l'expert.

## En Java

```java
class Moteur {
    private boolean allume;
    void demarrer() { allume = true; }
    boolean estAllume() { return allume; }
}

class Voiture {
    private final Moteur moteur = new Moteur();

    void demarrer() {
        moteur.demarrer();            // délégation : c'est le moteur qui sait faire
    }

    boolean prete() {
        return moteur.estAllume();
    }
}
```

## Pièges courants

- Écrire des méthodes qui ne font que déléguer une à une, en masse : c'est parfois le signe qu'il faut exposer une interface plutôt que tout recopier.
- Enchaîner les délégations sur plusieurs niveaux rend le code difficile à suivre.

## À retenir

- Délégation = « je confie à mon composant ».
- Alternative souple à l'héritage, combinée à la composition.
- Kotlin a un mot-clé dédié (`by`) ; en Java, on l'écrit à la main.
