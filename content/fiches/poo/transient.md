---
mot: TRANSIENT
titre: transient
niveau: 3
voir_aussi: [SERIALISATION, FINAL, STATIQUE, VOLATILE]
docs:
  - titre: Oracle – Sérialisation d'objets
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/serialization/index.html
defis:
  - affirmation: "Un attribut `transient` est sauvegardé mais chiffré."
    reponse: faux
    explication: "Il est ignoré : jamais écrit à la sérialisation."
    phrase: "Oublier de recalculer l'attribut après lecture : il reste `null`."
  - affirmation: "Après relecture, un attribut `transient` d'objet vaut `null`."
    reponse: vrai
    explication: "Les valeurs par défaut du type s'appliquent : `null`, `0` ou `false`."
    phrase: "Valeur par défaut à la relecture."
---

## Définition

**`transient`** est un modificateur d'attribut : il **exclut** l'attribut de la **sérialisation**. À la relecture, il vaut la **valeur par défaut** de son type.

## Analogie

Une affaire laissée hors du carton de déménagement : elle reste sur place.

## En Java

```java
import java.io.Serializable;

class Session implements Serializable {
    String utilisateur;
    transient String jeton;        // secret : ne doit pas être enregistré
    transient int tentatives;      // revient à 0 à la relecture
}
```

## Pièges courants

- Oublier de recalculer l'attribut après lecture : il reste `null`.
- Le mettre sur un attribut `static` : inutile, ils ne sont jamais sérialisés.

## À retenir

- Attribut ignoré à la sérialisation.
- Valeur par défaut à la relecture.
