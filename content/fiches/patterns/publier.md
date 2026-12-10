---
mot: PUBLIER
titre: Publier (publier-s'abonner)
niveau: 1
voir_aussi: [ABONNE, EVENEMENT, OBSERVATEUR]
docs:
  - titre: Wikipédia – Publish-subscribe
    url: https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern
defis:
  - affirmation: "Avec publier-s'abonner, l'émetteur connaît la liste de ses lecteurs."
    reponse: faux
    explication: "Un intermédiaire s'en charge ; l'émetteur ne les connaît pas."
    phrase: "L'émetteur ne connaît pas ses lecteurs."
  - affirmation: "On peut ajouter un abonné sans toucher à l'émetteur."
    reponse: vrai
    explication: "Il s'inscrit auprès de l'intermédiaire."
    phrase: "On ajoute un abonné sans toucher à l'émetteur."
---

## Définition

**Publier**, c'est **envoyer un message** sans savoir qui le lira. Dans le modèle **publier-s'abonner**, un intermédiaire (un bus, un *broker*) reçoit les messages et les **distribue** aux abonnés intéressés.

## Analogie

Une radio : elle émet, et n'importe qui peut allumer son poste pour écouter.

## En Java

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

class Bus {   // l'intermédiaire
    private final Map<String, List<Consumer<String>>> abonnes = new HashMap<>();
    void abonner(String sujet, Consumer<String> a) {
        abonnes.computeIfAbsent(sujet, k -> new ArrayList<>()).add(a);
    }
    void publier(String sujet, String message) {
        abonnes.getOrDefault(sujet, List.of()).forEach(a -> a.accept(message));
    }
}
```

## Pièges courants

- Croire que l'émetteur connaît ses lecteurs : c'est tout l'inverse.
- Ne plus savoir qui réagit à quoi quand les messages se multiplient.

## À retenir

- L'émetteur ne connaît pas ses lecteurs.
- On ajoute un abonné sans toucher à l'émetteur.
