---
mot: HEXAGONALE
titre: Architecture hexagonale
niveau: 3
voir_aussi: [INJECTION, REPOSITORY, ADAPTATEUR]
docs:
  - titre: Alistair Cockburn – Hexagonal Architecture
    url: https://alistair.cockburn.us/hexagonal-architecture/
defis:
  - affirmation: "En architecture hexagonale, le domaine se teste sans base ni réseau."
    reponse: vrai
    explication: "Il ne dépend d'aucun framework."
    phrase: "Le domaine se teste sans base ni réseau."
  - affirmation: "Une annotation JPA dans le domaine respecte l'architecture hexagonale."
    reponse: faux
    explication: "La dépendance repart dans le mauvais sens."
    phrase: "Importer une classe du framework (annotation JPA, client HTTP) dans le domaine : la dépendance repart dans le mauvais sens."
---

## Définition

L'**architecture hexagonale** (ports et adaptateurs) place le **domaine métier au centre**, sans dépendance vers les frameworks. Le domaine définit des **ports** (interfaces) ; à l'extérieur, des **adaptateurs** les implémentent pour une base, une API ou un service de paiement.

## Analogie

Une prise électrique murale : l'appareil ne sait pas si le courant vient d'une centrale ou de panneaux solaires, il ne connaît que la prise.

## En Java

```java
// Le domaine : il ne connaît que son port
interface PaiementPort {
    boolean payer(String client, int centimes);
}

class Commande {
    private final PaiementPort paiement;
    Commande(PaiementPort paiement) { this.paiement = paiement; }
    String valider(String client, int centimes) {
        return paiement.payer(client, centimes) ? "payée" : "refusée";
    }
}

// À l'extérieur : un adaptateur par technologie
class FauxPaiementAdapter implements PaiementPort {
    public boolean payer(String client, int centimes) { return centimes < 100_000; }
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new Commande(new FauxPaiementAdapter()).valider("Ada", 4_200));
    }
}
```

## Pièges courants

- Importer une classe du framework (annotation JPA, client HTTP) dans le domaine : la dépendance repart dans le mauvais sens.
- Créer des ports pour tout, même ce qui ne changera jamais : beaucoup d'interfaces pour rien.

## À retenir

- Domaine au centre, sans framework.
- Ports = interfaces du domaine, adaptateurs = implémentations dehors.
- Le domaine se teste sans base ni réseau.
