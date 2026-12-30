---
mot: UNITOFWORK
titre: Unit of Work
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Unit of Work
  url: https://martinfowler.com/eaaCatalog/unitOfWork.html
defis:
- affirmation: Grouper les écritures en fin d'opération garde les données cohérentes.
  reponse: vrai
  explication: Suivre les changements, puis tout valider.
  phrase: Suivre les changements, puis tout valider.
- affirmation: Il faut valider la transaction après chaque champ modifié.
  reponse: faux
  explication: Valider à la fin de l'opération métier.
  phrase: 'Valider après chaque petite modification : valider à la fin de l''opération métier.'
---

## Définition

Le Unit of Work **suit les objets créés, modifiés ou supprimés puis enregistre tout en une fois**. Les écritures restent cohérentes et les allers-retours avec la base diminuent.

## Analogie

Remplir son chariot puis passer une seule fois à la caisse.

## En Java

```java
import java.util.*;

class UnitOfWork {
    private final List<String> changes = new ArrayList<>();
    void register(String change) { changes.add(change); }
    void commit() { changes.forEach(System.out::println); changes.clear(); } // écriture groupée
}
```

## Pièges courants

- Valider après chaque petite modification : valider à la fin de l'opération métier.
- Partager la même unité entre requêtes : en créer une par opération.

## À retenir

- Suivre les changements, puis tout valider.
- Une unité par transaction métier.
