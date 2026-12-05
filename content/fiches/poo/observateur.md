---
mot: OBSERVATEUR
titre: Observateur (Observer)
niveau: 3
voir_aussi: [INTERFACE, COUPLAGE, DELEGATION, POLYMORPHISME]
docs:
  - titre: Wikipédia – Observateur (patron de conception)
    url: https://fr.wikipedia.org/wiki/Observateur_(patron_de_conception)
---

## Définition

L'observateur est un patron de conception où un objet (le **sujet**) **prévient automatiquement une liste d'abonnés** (les **observateurs**) quand quelque chose change. Le sujet ne connaît que l'interface des observateurs, pas leur classe : on peut en ajouter sans le modifier.

## Analogie

S'abonner à une chaîne vidéo : la chaîne publie, les abonnés sont notifiés. Elle ne sait pas qui ils sont, et chacun peut se désabonner.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

interface Observateur {
    void notifier(String evenement);
}

class Boutique {
    private final List<Observateur> abonnes = new ArrayList<>();

    void abonner(Observateur o) { abonnes.add(o); }
    void desabonner(Observateur o) { abonnes.remove(o); }

    void nouveauProduit(String nom) {
        for (Observateur o : abonnes) o.notifier("Nouveau : " + nom);
    }
}

class Journal implements Observateur {
    final List<String> lignes = new ArrayList<>();
    public void notifier(String evenement) { lignes.add(evenement); }
}

// boutique.abonner(new Journal());
// boutique.abonner(e -> System.out.println(e));   // une lambda suffit
```

## Pièges courants

- Oublier de désabonner : les observateurs restent en mémoire (fuite mémoire).
- Un observateur qui modifie le sujet pendant la notification peut créer des boucles.
- L'ordre des notifications n'est pas garanti en général : ne pas en dépendre.

## À retenir

- Sujet + liste d'observateurs derrière une interface.
- Partout : écouteurs Swing/JavaFX (`addActionListener`), événements de Spring, flux réactifs.
- Découple celui qui émet de ceux qui réagissent.
