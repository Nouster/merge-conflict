---
mot: ARCHITECTURE
titre: Architecture logicielle
niveau: 3
voir_aussi: [MVC, SOLID, REPOSITORY, INJECTION]
docs:
  - titre: Wikipédia – Architecture logicielle
    url: https://fr.wikipedia.org/wiki/Architecture_logicielle
defis:
  - affirmation: "Les microservices sont le meilleur choix, même pour un petit projet."
    reponse: faux
    explication: "La complexité dépasse alors le bénéfice."
    phrase: "Choisir les microservices pour un petit projet : la complexité dépasse le bénéfice."
  - affirmation: "Un repository qui appelle le contrôleur fait remonter les dépendances dans le mauvais sens."
    reponse: vrai
    explication: "Elles doivent aller vers le métier."
    phrase: "Laisser les dépendances remonter (le repository qui appelle le contrôleur)."
---

## Définition

L'**architecture logicielle** décrit l'organisation **d'ensemble** d'une application : ses grandes parties, leurs responsabilités et la direction de leurs dépendances. Les styles courants en Java : **en couches** (contrôleur → service → repository), **hexagonale** (le métier au centre, les technologies en périphérie) ou **microservices**. Les patterns du GoF vivent à l'intérieur de ces blocs.

## Analogie

Le plan d'urbanisme d'une ville : il ne dessine pas chaque maison, mais il décide où sont les quartiers, les routes et les réseaux.

## En Java

```java
// Architecture en couches : chaque couche ne dépend que de la suivante (vers le bas)

record Produit(long id, String nom, double prix) { }

// Couche accès aux données
interface Produits {
    java.util.Optional<Produit> parId(long id);
}

// Couche métier : les règles, sans technologie
class ServicePrix {
    private final Produits produits;
    ServicePrix(Produits produits) { this.produits = produits; }

    double prixTtc(long id) {
        return produits.parId(id).map(p -> p.prix() * 1.2)
            .orElseThrow(() -> new IllegalArgumentException("produit inconnu"));
    }
}

// Couche présentation : traduit la demande, appelle le métier
class ControleurPrix {
    private final ServicePrix service;
    ControleurPrix(ServicePrix service) { this.service = service; }

    String get(String idTexte) {
        return String.format("%.2f €", service.prixTtc(Long.parseLong(idTexte)));
    }
}
```

## Pièges courants

- Laisser les dépendances remonter (le repository qui appelle le contrôleur).
- Choisir les microservices pour un petit projet : la complexité dépasse le bénéfice.
- Mettre la logique métier dans le contrôleur ou dans la base.

## À retenir

- L'organisation d'ensemble et le sens des dépendances.
- Couches, hexagonale, microservices.
- Le métier au centre, protégé des technologies.
