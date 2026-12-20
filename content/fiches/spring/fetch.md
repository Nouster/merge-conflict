---
mot: FETCH
titre: Fetch
niveau: 2
voir_aussi: [RELATION, LAZY, EAGER]
docs:
  - titre: Jakarta Persistence – FetchType
    url: https://jakarta.ee/specifications/persistence/3.1/apidocs/jakarta.persistence/jakarta/persistence/fetchtype
defis:
  - affirmation: "Une relation `@ManyToOne` est chargée à la demande par défaut."
    reponse: faux
    explication: "Elle est chargée tout de suite par défaut."
    phrase: "Tout charger en EAGER : chaque lecture tire un grand graphe d'objets."
  - affirmation: "`@OneToMany` charge ses éléments à la demande par défaut."
    reponse: vrai
    explication: "Le chargement est paresseux."
    phrase: "`EAGER` : tout de suite ; `LAZY` : à la demande."
---

## Définition

Le **fetch** est la **stratégie de chargement d'une relation** : tout de suite (`EAGER`) ou à la demande (`LAZY`). Le bon choix évite de charger trop de données.

## Analogie

Un dossier avec des pièces jointes : on ouvre le dossier tout de suite, les pièces seulement si on les demande.

## En Java

```java
@ManyToOne(fetch = FetchType.LAZY)       // le propriétaire n'est lu que si on l'utilise
Proprietaire proprietaire;
```

## Pièges courants

- Tout charger en EAGER : chaque lecture tire un grand graphe d'objets.
- Lire une relation LAZY hors de la transaction : `LazyInitializationException`.

## À retenir

- `EAGER` : tout de suite ; `LAZY` : à la demande.
- Une relation LAZY se lit dans la transaction.
