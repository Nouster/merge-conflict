---
mot: SERIALISATION
titre: Sérialisation
niveau: 3
voir_aussi: [TRANSIENT, IMMUABLE, DEEPCOPY, RECORD]
docs:
  - titre: Oracle – Sérialisation d'objets
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/serialization/index.html
defis:
  - affirmation: "Toute classe peut être sérialisée sans rien déclarer."
    reponse: faux
    explication: "Elle doit implémenter `Serializable`, sinon `NotSerializableException`."
    phrase: "Désérialiser des données qui ne viennent pas d'une source sûre : faille de sécurité connue."
  - affirmation: "`transient` exclut un attribut de la sérialisation."
    reponse: vrai
    explication: "À la relecture, il reprend sa valeur par défaut."
    phrase: "Ne jamais désérialiser une source non fiable."
---

## Définition

La **sérialisation** transforme un **objet en suite d'octets** pour le **stocker** ou l'**envoyer**. La **désérialisation** fait l'inverse. En Java, la classe doit implémenter `Serializable`.

## Analogie

Mettre un meuble en kit dans un carton : on l'envoie, puis on le remonte à l'arrivée.

## En Java

```java
import java.io.Serializable;

class Utilisateur implements Serializable {
    private static final long serialVersionUID = 1L;
    String nom;
    transient String motDePasse;       // jamais écrit
}
```

## Pièges courants

- Désérialiser des données qui ne viennent pas d'une source sûre : faille de sécurité connue.
- Modifier la classe sans gérer `serialVersionUID` : les anciens fichiers deviennent illisibles.

## À retenir

- `Serializable`, `transient`, `serialVersionUID`.
- Ne jamais désérialiser une source non fiable.
