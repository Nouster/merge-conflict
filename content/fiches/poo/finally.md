---
mot: FINALLY
titre: finally
niveau: 2
voir_aussi: [TRY, CATCH, RETURN, EXCEPTION]
docs:
  - titre: The Java Tutorials – Le bloc finally
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html
defis:
  - affirmation: "Le bloc `finally` est ignoré si le `try` contient un `return`."
    reponse: faux
    explication: "Il s'exécute quand même avant que la méthode ne rende la main."
    phrase: "Mettre un `return` dans le `finally` : il écrase le résultat et cache les exceptions."
  - affirmation: "Il s'exécute qu'une exception soit lancée ou non."
    reponse: vrai
    explication: "C'est l'endroit prévu pour libérer une ressource."
    phrase: "Pour fermer les ressources : préférer `try` avec ressources."
---

## Définition

Le bloc **`finally`** s'exécute **dans tous les cas** à la fin d'un `try` : succès, exception ou `return`. Il sert à **libérer ce qui a été ouvert** (fichier, connexion, verrou).

## Analogie

Éteindre la lumière en sortant : qu'on ait trouvé ce qu'on cherchait ou non.

## En Java

```java
class Demo {
    String exemple() {
        try {
            return "try";
        } finally {
            System.out.println("toujours exécuté");   // affiché avant le retour
        }
    }
}
```

## Pièges courants

- Mettre un `return` dans le `finally` : il écrase le résultat et cache les exceptions.
- Oublier qu'aujourd'hui `try` avec ressources ferme tout seul les ressources.

## À retenir

- Exécuté dans tous les cas.
- Pour fermer les ressources : préférer `try` avec ressources.
