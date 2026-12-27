---
mot: STORE
titre: "Store d'une extension JUnit"
niveau: 3
voir_aussi: [HOOK, LIFECYCLE, STATE, BEFOREALL]
docs:
  - titre: "JUnit 5 – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un Namespace évite que deux extensions écrasent leurs clés."
    reponse: vrai
    explication: "Chaque espace de noms est isolé."
    phrase: "Un Namespace évite les collisions de clés."
  - affirmation: "Un champ d'extension est le rangement conseillé en parallèle."
    reponse: faux
    explication: "Ce champ serait partagé entre les tests."
    phrase: "Garder l'état dans un champ de l'extension, partagé entre des tests parallèles."
---

## Définition

Le Store est **le rangement clé-valeur qu'une extension JUnit reçoit par le contexte**. Il permet de passer une donnée d'un callback à l'autre sans champ partagé.

## Analogie

Le vestiaire d'une piscine : on dépose ses affaires à l'entrée et on les reprend à la sortie, chacun dans son casier.

## En Java

```java
import org.junit.jupiter.api.extension.*;
import org.junit.jupiter.api.extension.ExtensionContext.Namespace;

class Chrono implements BeforeEachCallback, AfterEachCallback {
    private static final Namespace NS = Namespace.create(Chrono.class);

    public void beforeEach(ExtensionContext ctx) {
        ctx.getStore(NS).put("debut", System.nanoTime()); // range par test
    }

    public void afterEach(ExtensionContext ctx) {
        long debut = ctx.getStore(NS).remove("debut", long.class);
        System.out.println(System.nanoTime() - debut);
    }
}
```

## Pièges courants

- Garder l'état dans un champ de l'extension, partagé entre des tests parallèles.
- Utiliser le même Namespace que d'autres extensions et écraser leurs clés.

## À retenir

- Le Store appartient à un contexte : méthode, classe ou moteur.
- Un Namespace évite les collisions de clés.
