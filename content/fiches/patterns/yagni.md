---
mot: YAGNI
titre: YAGNI
niveau: 1
voir_aussi: [KISS, PATRON, SPAGHETTI]
docs:
  - titre: Martin Fowler – Yagni
    url: https://martinfowler.com/bliki/Yagni.html
defis:
  - affirmation: "YAGNI justifie de ne pas écrire de tests."
    reponse: faux
    explication: "Les tests servent tout de suite."
    phrase: "L'utiliser comme excuse pour ne pas écrire de tests : les tests, eux, servent tout de suite."
  - affirmation: "YAGNI déconseille d'écrire du code « au cas où »."
    reponse: vrai
    explication: "On ajoute quand le besoin arrive."
    phrase: "Pas de code « au cas où »."
---

## Définition

**YAGNI** (*You Aren't Gonna Need It*) : ne pas écrire une fonction **tant qu'on n'en a pas besoin**. Le code écrit « au cas où » coûte du temps à écrire, à tester et à maintenir, et le besoin réel arrive souvent sous une autre forme.

## Analogie

Faire ses valises : emporter un parapluie, trois manteaux et une tente « au cas où » alourdit tout le voyage.

## En Java

```java
class Export {
    // Besoin actuel : un export CSV. Pas d'interface « Exporteur » pour PDF, XML et JSON « au cas où ».
    static String csv(String nom, int prix) {
        return nom + ";" + prix;
    }
}
```

## Pièges courants

- Préparer des options de configuration que personne ne demande.
- L'utiliser comme excuse pour ne pas écrire de tests : les tests, eux, servent tout de suite.

## À retenir

- Pas de code « au cas où ».
- On ajoute quand le besoin arrive.
