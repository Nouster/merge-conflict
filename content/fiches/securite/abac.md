---
mot: ABAC
titre: Contrôle d'accès par attributs
niveau: 2
voir_aussi: [RBAC, PERMISSION, TENANT]
docs:
  - titre: NIST – Attribute Based Access Control
    url: https://csrc.nist.gov/projects/attribute-based-access-control
defis:
  - affirmation: "L'ABAC ne regarde que le rôle de l'utilisateur."
    reponse: faux
    explication: "Il combine de nombreux attributs."
    phrase: "L'ABAC combine attributs de l'utilisateur, de la ressource et du contexte."
  - affirmation: "Une règle ABAC peut dépendre de l'heure ou du pays."
    reponse: vrai
    explication: "Le contexte compte."
    phrase: "Une règle peut dépendre de l'heure ou du pays."
---

## Définition

L'**ABAC** (Attribute-Based Access Control) décide à partir d'**attributs** : de l'utilisateur (service, ancienneté), de la ressource (propriétaire, sensibilité) et du **contexte** (heure, pays, appareil). Il exprime des règles fines, mais elles sont plus dures à relire et à tester.

## Analogie

Un videur qui regarde l'âge, la tenue et l'heure, pas seulement la carte de membre.

## En Java

```java
class Exemple {
    record Demande(String service, String region, int heure, String regionDocument) {}

    static boolean autorise(Demande d) {
        return d.service().equals("ventes")
            && d.region().equals(d.regionDocument())   // même région que le document
            && d.heure() >= 8 && d.heure() < 19;       // en heures ouvrées
    }
}
```

## Pièges courants

- Écrire des règles si complexes que personne ne sait plus qui a accès à quoi.
- Se fier à un attribut envoyé par le client sans le vérifier.

## À retenir

- L'ABAC combine attributs de l'utilisateur, de la ressource et du contexte.
- Une règle peut dépendre de l'heure ou du pays.
