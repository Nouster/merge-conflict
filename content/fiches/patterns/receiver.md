---
mot: "RECEIVER"
titre: "Récepteur"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Command"
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "La commande garde une référence vers son récepteur."
    reponse: vrai
    explication: "Elle peut ainsi agir plus tard."
    phrase: "Le récepteur agit, la commande relaie."
  - affirmation: "Le récepteur est le bouton qui lance la commande."
    reponse: faux
    explication: "Celui-là est l'invocateur."
    phrase: "Mettre la logique dans la commande au lieu du récepteur."
---

## Définition

Le **récepteur** d'une commande est l'objet qui **fait le travail réel**.

## Analogie

La cuisine qui exécute le bon de commande du serveur.

## En Java

```java
class Light { void on() { } }                    // le récepteur
class TurnOn implements Runnable {
    private final Light light;
    TurnOn(Light light) { this.light = light; }
    public void run() { light.on(); }            // la commande délègue
}
```

## Pièges courants

- Mettre la logique dans la commande au lieu du récepteur.
- Coupler le bouton directement au récepteur.

## À retenir

- Le récepteur agit, la commande relaie.
- Le bouton ignore le récepteur.
