---
mot: FRONTIERE
titre: Frontière
niveau: 3
voir_aussi: [MODULAIRE, HEXAGONALE, MICROSERVICE]
docs:
  - titre: Martin Fowler – Bounded Context
    url: https://martinfowler.com/bliki/BoundedContext.html
defis:
  - affirmation: "Une frontière entre modules peut se traverser par n'importe quelle classe."
    reponse: faux
    explication: "On ne la traverse que par une interface prévue."
    phrase: "On ne traverse une frontière que par une interface prévue."
  - affirmation: "Bien placer les frontières compte plus que le choix entre monolithe et microservices."
    reponse: vrai
    explication: "Une mauvaise frontière coûte cher dans les deux cas."
    phrase: "Bien placer les frontières compte plus que le choix de l'architecture."
---

## Définition

Une **frontière** sépare deux parties d'un système ; on ne la **traverse que par une interface** prévue (un port, une API, un événement). Chaque côté peut changer son intérieur sans casser l'autre. Le métier dicte où les placer.

## Analogie

Une frontière entre pays : on passe par les postes prévus, avec les papiers demandés.

## En Java

```java
// Ce qui traverse la frontière : une interface et des données simples
record ClientInfo(long id, String nom) {}
interface AnnuaireClients { ClientInfo trouver(long id); }

// De l'autre côté, la classe Client riche (adresse, historique…) reste cachée
class AnnuaireInterne implements AnnuaireClients {
    public ClientInfo trouver(long id) { return new ClientInfo(id, "Ada"); }
}
```

## Pièges courants

- Laisser passer des objets internes à travers la frontière.
- Tracer les frontières selon les couches techniques plutôt que selon le métier.

## À retenir

- On ne traverse une frontière que par une interface prévue.
- Bien placer les frontières compte plus que le choix de l'architecture.
