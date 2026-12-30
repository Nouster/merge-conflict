---
mot: STACKTRACE
titre: Stack trace
niveau: 2
voir_aussi: [EXCEPTION, CATCH, THROW, STACK]
docs:
  - titre: The Java Tutorials – Exceptions
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html
defis:
  - affirmation: "La première ligne d'une stack trace indique où le bug a été corrigé."
    reponse: faux
    explication: "Elle indique le type et le message de l'exception ; les lignes suivantes montrent la chaîne d'appels."
    phrase: "Lire seulement le message : c'est la ligne de votre code dans la trace qui indique le coup."
  - affirmation: "La ligne la plus haute de la pile est l'endroit où l'exception a été lancée."
    reponse: vrai
    explication: "Les lignes en dessous remontent jusqu'à `main`."
    phrase: "On la conserve dans les logs."
---

## Définition

Une **stack trace** est la **liste des appels de méthodes** en cours quand l'exception a été créée : du point où elle a été lancée jusqu'à `main`. Elle indique **où** et **par quel chemin** le problème est arrivé.

## Analogie

Le fil d'Ariane d'un jeu : on remonte les étapes pour comprendre comment on est arrivé là.

## En Java

```java
class Demo {
    void a() { b(); }
    void b() { throw new IllegalStateException("Boom"); }

    void exemple() {
        try {
            a();
        } catch (IllegalStateException e) {
            e.printStackTrace();   // affiche b() puis a() puis exemple()
        }
    }
}
```

## Pièges courants

- Lire seulement le message : c'est la ligne de votre code dans la trace qui indique le coup.
- Afficher la trace en production sans la journaliser : on perd l'information.

## À retenir

- Elle se lit de haut en bas, du lancement jusqu'à `main`.
- On la conserve dans les logs.
