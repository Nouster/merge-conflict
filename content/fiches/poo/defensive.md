---
mot: DEFENSIVE
titre: Copie défensive
niveau: 3
voir_aussi: [ALIAS, DEEPCOPY, IMMUTABLE, ENCAPSULATION]
docs:
  - titre: Wikipédia – Programmation défensive
    url: https://fr.wikipedia.org/wiki/Programmation_d%C3%A9fensive
defis:
  - affirmation: "Un getter qui renvoie directement une liste interne préserve l'encapsulation."
    reponse: faux
    explication: "L'appelant peut la modifier : il faut renvoyer une copie ou une vue non modifiable."
    phrase: "Oublier la copie à l'entrée : l'appelant garde la main sur la liste."
  - affirmation: "On copie aussi à l'entrée, dans le constructeur."
    reponse: vrai
    explication: "Sinon l'appelant garde une référence et peut changer l'état interne."
    phrase: "Copier à l'entrée et à la sortie."
---

## Définition

Une **copie défensive** est une copie faite **à l'entrée ou à la sortie** d'un objet pour que le **code extérieur ne puisse pas modifier son état interne**. Elle protège les **invariants**.

## Analogie

Remettre un double de ses clés plutôt que l'original.

## En Java

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Equipe {
    private final List<String> membres;

    Equipe(List<String> membres) {
        this.membres = new ArrayList<>(membres);          // copie à l'entrée
    }

    List<String> membres() {
        return Collections.unmodifiableList(membres);     // vue non modifiable à la sortie
    }
}
```

## Pièges courants

- Oublier la copie à l'entrée : l'appelant garde la main sur la liste.
- Copier à chaque lecture un gros objet : coûteux, une vue non modifiable suffit.

## À retenir

- Copier à l'entrée et à la sortie.
- Une vue non modifiable évite la copie.
