---
mot: MAPS
titre: MAPS
niveau: 1
voir_aussi: []
docs:
- titre: docs.oracle.com
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html
defis:
- affirmation: Clé vers valeur.
  reponse: vrai
  explication: Les maps associent des clés uniques à des valeurs.
  phrase: Clé vers valeur.
- affirmation: 'Bonne idée : modifier une clé après insertion.'
  reponse: faux
  explication: La valeur devient introuvable.
  phrase: 'Modifier une clé après insertion : la valeur devient introuvable.'
---

## Définition

Les **maps** associent des clés uniques à des valeurs. `HashMap` et `TreeMap` en sont.

## Analogie

Des annuaires : un nom mène à un numéro.

## En Java

```java
import java.util.Map;

class Annuaire {
    Map<String, Integer> ages = Map.of("Ana", 30); // immuable
}
```

## Pièges courants

- Modifier une clé après insertion : la valeur devient introuvable.
- Supposer un ordre avec HashMap : utiliser LinkedHashMap ou TreeMap.

## À retenir

- Clé vers valeur.
- Clés uniques.
