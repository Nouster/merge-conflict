---
mot: FEATUREFLAG
titre: Feature flag
niveau: 2
voir_aussi: [DEPLOIEMENT, PROGRESSIF, LIVRAISON]
docs:
  - titre: Martin Fowler – Feature Toggles
    url: https://martinfowler.com/articles/feature-toggles.html
defis:
  - affirmation: "Un feature flag oblige à redéployer pour activer la fonction."
    reponse: faux
    explication: "On l'active sans redéployer."
    phrase: "On l'active sans redéployer."
  - affirmation: "Un flag oublié devient de la dette technique."
    reponse: vrai
    explication: "On le retire une fois inutile."
    phrase: "Un flag oublié devient de la dette technique : on le retire une fois inutile."
---

## Définition

Un **feature flag** est un **interrupteur** dans le code : la fonction est livrée **éteinte**, puis allumée quand on veut, pour tout le monde ou une partie des utilisateurs, sans redéployer.

## Analogie

Un interrupteur posé pendant les travaux : le câblage est là, la lumière s'allume plus tard.

## En Java

```java
import java.util.Set;

class Paiement {
    private final Set<String> flagsActifs;
    Paiement(Set<String> flagsActifs) { this.flagsActifs = flagsActifs; }

    String payer(int montant) {
        if (flagsActifs.contains("paiement-v2")) return "v2:" + montant;   // nouvelle version
        return "v1:" + montant;                                            // ancienne version
    }
}
```

## Pièges courants

- Garder des dizaines de flags morts dans le code.
- Tester seulement la combinaison « tous allumés ».

## À retenir

- On l'active sans redéployer.
- Un flag oublié devient de la dette technique : on le retire une fois inutile.
