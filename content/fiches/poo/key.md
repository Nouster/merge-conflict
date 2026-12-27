---
mot: KEY
titre: "Clé"
niveau: 3
voir_aussi: [MAP, HASHCODE]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Une `Map` n'a qu'une valeur par clé."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Unique dans la table."
  - affirmation: "Une clé peut changer librement après insertion."
    reponse: faux
    explication: "Elle deviendrait introuvable."
    phrase: "Modifier un objet utilisé comme clé."
---

## Définition

La clé **identifie une entrée** dans une table.

## Analogie

Le numéro d'un casier.

## En Java

```java
class Exemple {
  void exemple() {
    var m = new java.util.HashMap<String, Integer>();
    m.put("cle", 1);
  }
}
```

## Pièges courants

- Modifier un objet utilisé comme clé.
- Oublier `equals` et `hashCode`.

## À retenir

- Unique dans la table.
- Préférer des clés immuables.
