---
mot: MONTEUR
titre: Monteur (Builder)
niveau: 2
voir_aussi: [PROTOTYPE, COMPOSITION, CREATION]
docs:
  - titre: Refactoring.Guru – Monteur
    url: https://refactoring.guru/fr/design-patterns/builder
defis:
  - affirmation: "Un monteur permet de construire des objets immuables."
    reponse: vrai
    explication: "Tout est fixé au `build()`."
    phrase: "Permet des objets immuables."
  - affirmation: "Un monteur est utile même pour une classe à deux champs."
    reponse: faux
    explication: "Un constructeur suffit."
    phrase: "Écrire un monteur pour une classe à deux champs : un constructeur suffit."
---

## Définition

Le **Monteur** construit un objet complexe **étape par étape**, avec des méthodes nommées qu'on enchaîne, puis une méthode finale (`build()`) qui crée l'objet. Il évite les constructeurs à dix paramètres et permet des objets immuables. `StringBuilder` et `HttpRequest.newBuilder()` en sont des exemples.

## Analogie

Commander un sandwich au comptoir : pain, puis garniture, puis sauce, puis « c'est tout ». Le sandwich n'est assemblé qu'à la fin.

## En Java

```java
import java.net.URI;
import java.net.http.HttpRequest;
import java.time.Duration;

record Courriel(String a, String sujet, String corps, boolean urgent) {
    static Monteur pour(String a) { return new Monteur(a); }

    static class Monteur {
        private final String a;
        private String sujet = "", corps = "";
        private boolean urgent;

        Monteur(String a) { this.a = a; }
        Monteur sujet(String s) { sujet = s; return this; }
        Monteur corps(String c) { corps = c; return this; }
        Monteur urgent() { urgent = true; return this; }
        Courriel construire() { return new Courriel(a, sujet, corps, urgent); }
    }
}

class Demo {
    static void lancer() {
        Courriel c = Courriel.pour("ada@example.org").sujet("Rappel").urgent().construire();

        // Le même patron dans le JDK
        HttpRequest requete = HttpRequest.newBuilder(URI.create("https://example.org"))
            .timeout(Duration.ofSeconds(5))
            .GET()
            .build();
    }
}
```

## Pièges courants

- Oublier de vérifier les champs obligatoires dans `construire()`.
- Réutiliser un même monteur pour plusieurs objets sans le remettre à zéro.
- Écrire un monteur pour une classe à deux champs : un constructeur suffit.

## À retenir

- Construction pas à pas, méthodes chaînées, puis `build()`.
- Lisible quand il y a beaucoup de paramètres optionnels.
- Permet des objets immuables.
