---
mot: RESOLVER
titre: "Resolver"
niveau: 3
voir_aussi: [INJECT, PARAMETER, MODULE, IMPORT]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Deux extensions JUnit en concurrence sur un paramètre font échouer le test."
    reponse: vrai
    explication: "JUnit refuse de choisir."
    phrase: "Deux extensions qui acceptent le même paramètre provoquent une erreur."
  - affirmation: "Un `ParameterResolver` agit sans être enregistré d'aucune manière."
    reponse: faux
    explication: "Il faut l'enregistrer, par exemple avec `@ExtendWith`."
    phrase: "Oublier d'enregistrer l'extension avec `@ExtendWith`."
---

## Définition

Un **resolver** est un **composant qui trouve la valeur correspondant à une demande**. JUnit s'en sert pour fournir les arguments des méthodes, Jest pour localiser les modules.

## Analogie

Le vestiaire : on présente un ticket, l'employé retrouve le bon manteau.

## En Java

```java
import org.junit.jupiter.api.extension.ExtensionContext;
import org.junit.jupiter.api.extension.ParameterContext;
import org.junit.jupiter.api.extension.ParameterResolver;

class Graine implements ParameterResolver {
    public boolean supportsParameter(ParameterContext p, ExtensionContext c) {
        return p.getParameter().getType() == long.class;
    }

    public Object resolveParameter(ParameterContext p, ExtensionContext c) {
        return 42L; // valeur fournie au test
    }
}
```

## Pièges courants

- Deux extensions qui acceptent le même paramètre provoquent une erreur.
- Oublier d'enregistrer l'extension avec `@ExtendWith`.

## À retenir

- D'abord dire si le paramètre est pris en charge, puis le fournir.
- Jest permet de remplacer sa résolution des modules.
