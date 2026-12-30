---
mot: LSP
titre: LSP
niveau: 3
voir_aussi: []
docs:
- titre: en.wikipedia.org
  url: https://en.wikipedia.org/wiki/Liskov_substitution_principle
defis:
- affirmation: Sous-type substituable.
  reponse: vrai
  explication: 'Le principe de substitution de Liskov : un sous-type respecte le contrat de son type de base..'
  phrase: Sous-type substituable.
- affirmation: 'Bonne idée : hériter pour réutiliser du code.'
  reponse: faux
  explication: Une sous-classe qui refuse une méthode casse le contrat.
  phrase: 'Hériter pour réutiliser du code : une sous-classe qui refuse une méthode casse le contrat.'
---

## Définition

Le principe de **substitution de Liskov** : un sous-type respecte le contrat de son type de base.

## Analogie

Un remplaçant qui tient le même poste sans surprendre.

## En Java

```java
import java.util.List;

class Rapport {
    int compter(List<String> lignes) { // toute List doit convenir ici
        return lignes.size();
    }
}
```

## Pièges courants

- Hériter pour réutiliser du code : une sous-classe qui refuse une méthode casse le contrat.
- Renforcer les préconditions dans la sous-classe : les appelants échouent.

## À retenir

- Sous-type substituable.
- Même contrat.
