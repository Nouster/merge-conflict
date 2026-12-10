---
mot: NOTIFIER
titre: Notifier
niveau: 1
voir_aussi: [SUJET, ABONNE, EVENEMENT]
docs:
  - titre: Refactoring.Guru – Observateur
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "On peut notifier les abonnés en plein milieu d'une modification sans risque."
    reponse: faux
    explication: "Ils verraient un état à moitié fait."
    phrase: "Notifier au milieu d'une modification : les abonnés voient un état à moitié fait."
  - affirmation: "Notifier, c'est appeler la méthode de mise à jour de chaque abonné."
    reponse: vrai
    explication: "Une boucle sur la liste."
    phrase: "Notifier, c'est appeler la mise à jour de chaque abonné."
---

## Définition

**Notifier**, c'est **prévenir** tous les abonnés qu'un changement a eu lieu, en appelant leur méthode de mise à jour. On le fait **après** avoir fini de modifier l'état.

## Analogie

Le haut-parleur d'une gare : l'annonce est faite une fois le quai connu, pas avant.

## En Java

```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

class Commande {
    private final List<Consumer<String>> abonnes = new ArrayList<>();
    private String statut = "créée";
    void abonner(Consumer<String> a) { abonnes.add(a); }
    void expedier() {
        statut = "expédiée";       // d'abord finir la modification…
        notifier();                // …puis prévenir
    }
    private void notifier() { abonnes.forEach(a -> a.accept(statut)); }
}
```

## Pièges courants

- Notifier au milieu d'une modification : les abonnés voient un état à moitié fait.
- Modifier la liste des abonnés pendant qu'on la parcourt.

## À retenir

- Notifier, c'est appeler la mise à jour de chaque abonné.
- On notifie après avoir fini de modifier l'état.
