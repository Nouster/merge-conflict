---
mot: ASSERT
titre: assert
niveau: 3
voir_aussi: [PRECONDITION, INVARIANT, EXCEPTION, CONTRAT]
docs:
  - titre: Oracle – Programmation avec les assertions
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/assert-spec.html
defis:
  - affirmation: "`assert` est toujours actif à l'exécution."
    reponse: faux
    explication: "Il est désactivé par défaut : il faut lancer avec `-ea`."
    phrase: "Y mettre un code utile : si l'assertion est désactivée, il disparaît."
  - affirmation: "`assert` sert à vérifier des hypothèses du programmeur."
    reponse: vrai
    explication: "Pas à contrôler des données saisies par un utilisateur."
    phrase: "Désactivé par défaut, `-ea` pour l'activer."
---

## Définition

**`assert condition : message;`** vérifie une **hypothèse**. Si elle est fausse, il lève une `AssertionError`, mais seulement si les assertions sont **activées** (`-ea`). Il sert à **détecter des erreurs de programmation**.

## Analogie

Un témoin de contrôle dans une chaîne de montage : il ne sert qu'aux essais.

## En Java

```java
class Demo {
    int racine(int n) {
        assert n >= 0 : "n doit être positif";      // actif seulement avec -ea
        return (int) Math.sqrt(n);
    }
}
```

## Pièges courants

- Y mettre un code utile : si l'assertion est désactivée, il disparaît.
- Valider avec `assert` les données de l'utilisateur : utiliser une exception.

## À retenir

- Désactivé par défaut, `-ea` pour l'activer.
- Pour les erreurs de programmation, pas pour l'utilisateur.
