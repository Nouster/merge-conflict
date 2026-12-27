---
mot: CORE
titre: "Cœur métier (core)"
niveau: 2
voir_aussi: [ONION, SERVICE, ADAPTER, MOCK]
docs:
  - titre: "Javadoc – java.util.function"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/package-summary.html
defis:
  - affirmation: "Sans réseau ni base, le core se teste vite."
    reponse: vrai
    explication: "Il n'a rien d'externe à attendre."
    phrase: "Sans réseau ni base, il se teste vite et sans doublures compliquées."
  - affirmation: "Un appel SQL a sa place au milieu d'une règle métier du core."
    reponse: faux
    explication: "Les entrées-sorties restent à la périphérie."
    phrase: "Glisser un appel HTTP ou SQL au milieu d'une règle métier."
---

## Définition

Le core est **la partie qui porte les règles métier, indépendante des entrées-sorties**. Sans réseau ni base, il se teste vite et sans doublures compliquées.

## Analogie

Les règles des échecs, qui ne dépendent ni du plateau en bois ni de l'écran.

## En Java

```java
class Remise {
    // core : fonction pure, sans entrée-sortie
    static int appliquer(int total) {
        return total >= 100 ? total - 10 : total;
    }
}

class Demo {
    boolean verifier() {
        return Remise.appliquer(120) == 110;
    }
}
```

## Pièges courants

- Glisser un appel HTTP ou SQL au milieu d'une règle métier.
- Appeler « core » un fourre-tout d'utilitaires.

## À retenir

- Règles métier au centre.
- Entrées-sorties à la périphérie.
