---
mot: "BINDING"
titre: "Liaison"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La liaison bidirectionnelle met à jour des deux côtés."
    reponse: vrai
    explication: "Vue et modèle."
    phrase: "Automatique."
  - affirmation: "La liaison copie les données une seule fois."
    reponse: faux
    explication: "Elle les suit."
    phrase: "Boucles de mise à jour."
---

## Définition

La **liaison de données** **synchronise** la vue et le modèle.

## Analogie

Un miroir.

## En Java

```java
interface Listener { void changed(String v); }
class Field { Listener listener; void set(String v) { if (listener != null) listener.changed(v); } }
```

## Pièges courants

- Boucles de mise à jour.
- Trop de liaisons invisibles.

## À retenir

- Automatique.
- Une ou deux directions.
