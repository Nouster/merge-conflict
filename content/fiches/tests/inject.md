---
mot: INJECT
titre: Injecter une dépendance
niveau: 2
voir_aussi: [MOCK, MOCKITO, INJECTMOCKS, STUB]
docs:
  - titre: Javadoc – InjectMocks
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/InjectMocks.html
defis:
  - affirmation: "L'injection par constructeur permet de tester sans framework."
    reponse: vrai
    explication: "Le test appelle simplement le constructeur avec sa doublure."
    phrase: "L'injection par constructeur se teste sans framework."
  - affirmation: "`@InjectMocks` signale toujours une injection ratée."
    reponse: faux
    explication: "Mockito peut laisser un champ non injecté sans erreur."
    phrase: "Compter sur `@InjectMocks` pour signaler une injection ratée : Mockito peut échouer en silence."
---

## Définition

**Injecter**, c'est **fournir à un objet ses dépendances de l'extérieur** au lieu de le laisser les créer. Un test peut alors lui passer une doublure à la place du vrai service.

## Analogie

Une lampe avec une prise : on branche l'ampoule de son choix, sans démonter la lampe.

## En Java

```java
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
interface Horloge { int heure(); }
class Accueil {
    private final Horloge horloge;
    Accueil(Horloge horloge) { this.horloge = horloge; } // dépendance injectée
    String saluer() { return horloge.heure() < 18 ? "Bonjour" : "Bonsoir"; }
}
class AccueilTest {
    @Test void salueLeSoir() {
        Assertions.assertEquals("Bonsoir", new Accueil(() -> 20).saluer());
    }
}
```

## Pièges courants

- Créer la dépendance avec `new` dans la classe : le test ne peut plus la remplacer.
- Compter sur `@InjectMocks` pour signaler une injection ratée : Mockito peut échouer en silence.

## À retenir

- Recevoir ses dépendances plutôt que les fabriquer.
- L'injection par constructeur se teste sans framework.
