---
mot: SUPERFICIELLE
titre: Copie superficielle
niveau: 2
voir_aussi: [PROTOTYPE, PROFONDE, COPIE]
docs:
  - titre: Refactoring.Guru – Prototype
    url: https://refactoring.guru/fr/design-patterns/prototype
defis:
  - affirmation: "Après une copie superficielle, modifier la liste de la copie ne change pas l'original."
    reponse: faux
    explication: "La liste est partagée : l'original change aussi."
    phrase: "Une copie superficielle partage les objets contenus avec l'original."
  - affirmation: "`Object.clone()` fait par défaut une copie superficielle."
    reponse: vrai
    explication: "Il copie les champs, pas les objets qu'ils désignent."
    phrase: "`Object.clone()` fait par défaut une copie superficielle."
---

## Définition

Une copie **superficielle** crée un **nouvel objet** mais copie seulement les **références** de ses champs : les listes et objets qu'il contient restent **partagés** avec l'original. C'est le comportement par défaut de `clone()`.

## Analogie

Photocopier un carnet d'adresses où chaque page dit « voir le classeur bleu » : les deux carnets renvoient au même classeur.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Playlist implements Cloneable {
    List<String> titres = new ArrayList<>();

    @Override
    public Playlist clone() {
        try {
            return (Playlist) super.clone();   // copie superficielle : même liste titres
        } catch (CloneNotSupportedException e) {
            throw new AssertionError(e);
        }
    }
}
```

## Pièges courants

- Croire que la copie est indépendante : ses listes sont partagées avec l'original.
- Utiliser `clone()` sur un objet qui contient des listes sans les copier aussi.

## À retenir

- Une copie superficielle partage les objets contenus avec l'original.
- `Object.clone()` fait par défaut une copie superficielle.
