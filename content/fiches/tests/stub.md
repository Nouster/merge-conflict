---
mot: STUB
titre: Stub
niveau: 2
voir_aussi: [MOCK, BOUCHON, DOUBLURE, FIXTURE]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
  - titre: Martin Fowler – Test Double
    url: https://martinfowler.com/bliki/TestDouble.html
defis:
  - affirmation: "Avec un stub, on vérifie le résultat du code testé, pas le stub."
    reponse: vrai
    explication: "Vérifier les appels, c'est le rôle du mock."
    phrase: "On vérifie le résultat du code testé, pas le stub."
  - affirmation: "Vérifier les appels faits à un stub est son rôle."
    reponse: faux
    explication: "C'est le rôle d'un mock."
    phrase: "Vérifier les appels faits à un stub : c'est le rôle d'un mock, pas d'un stub."
---

## Définition

Un **stub** est une doublure qui **renvoie des réponses préparées** à l'avance, sans rien vérifier. Il sert à placer le code testé dans une situation précise : « l'horloge dit 20 h », « le dépôt ne trouve aucun client ». On l'écrit à la main ou avec Mockito (`when(...).thenReturn(...)`).

## Analogie

Un figurant au théâtre qui a une seule réplique : on lui donne son texte, il le dit quand on lui demande, et c'est tout.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

interface Horloge {
    int heure();
}

interface Notifieur {
    void envoyer(String message);
}

class Salutation {
    private final Horloge horloge;
    private final Notifieur notifieur;

    Salutation(Horloge horloge, Notifieur notifieur) {
        this.horloge = horloge;
        this.notifieur = notifieur;
    }

    String saluer(String nom) {
        String texte = (horloge.heure() < 18 ? "Bonjour " : "Bonsoir ") + nom;
        notifieur.envoyer(texte);
        return texte;
    }
}

class SalutationTest {
    @Test
    void ditBonsoirLeSoir() {
        Horloge vingtHeures = () -> 20;   // stub écrit à la main : une réponse figée
        Notifieur silencieux = message -> { };
        assertEquals("Bonsoir Ada", new Salutation(vingtHeures, silencieux).saluer("Ada"));
    }
}
```

## Pièges courants

- Vérifier les appels faits à un stub : c'est le rôle d'un mock, pas d'un stub.
- Préparer des réponses qui n'arriveraient jamais avec la vraie dépendance.
- Copier-coller le même stub partout au lieu d'une petite classe réutilisable.

## À retenir

- Stub = réponses toutes prêtes.
- Il place le code testé dans une situation donnée.
- On vérifie le résultat du code testé, pas le stub.
