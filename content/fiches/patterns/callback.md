---
mot: CALLBACK
titre: Callback
niveau: 3
voir_aussi: [OBSERVATEUR, STRATEGIE, COMMANDE]
docs:
  - titre: Documentation Java – Lambda Expressions
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html
defis:
  - affirmation: "Des callbacks imbriqués en cascade rendent le code illisible."
    reponse: vrai
    explication: "`CompletableFuture` enchaîne plus proprement."
    phrase: "Les imbriquer en cascade : le code devient illisible (callback hell) ; `CompletableFuture` enchaîne plus proprement."
  - affirmation: "Un callback s'exécute toujours sur le thread de l'interface graphique."
    reponse: faux
    explication: "Il faut savoir sur quel thread il tourne, sinon l'interface plante."
    phrase: "Oublier sur quel thread le callback s'exécute : modifier une interface graphique hors de son thread plante."
---

## Définition

Un **callback** est une fonction **passée à une autre méthode pour qu'elle l'appelle plus tard** : à la fin d'un traitement, sur un événement, pour chaque élément. En Java, c'est le plus souvent une lambda ou une interface fonctionnelle.

## Analogie

Laisser son numéro au garagiste : on ne reste pas devant l'atelier, c'est lui qui rappelle quand la voiture est prête.

## En Java

```java
import java.util.function.Consumer;

class Telechargement {
    static void lancer(String url, Consumer<String> quandFini) {
        String contenu = "contenu de " + url;   // le travail…
        quandFini.accept(contenu);              // …puis le rappel
    }
}

class Demo {
    public static void main(String[] args) {
        Telechargement.lancer("https://exemple.fr", texte -> System.out.println("Reçu : " + texte));
    }
}
```

## Pièges courants

- Les imbriquer en cascade : le code devient illisible (callback hell) ; `CompletableFuture` enchaîne plus proprement.
- Oublier sur quel thread le callback s'exécute : modifier une interface graphique hors de son thread plante.

## À retenir

- Une fonction confiée, appelée plus tard.
- En Java : une lambda ou une interface fonctionnelle.
- Pour enchaîner, préférer `CompletableFuture`.
