---
mot: ONION
titre: "Onion Architecture"
niveau: 2
voir_aussi: [CORE, ADAPTER, SERVICE, ISOLATION]
docs:
  - titre: "Jeffrey Palermo – The Onion Architecture"
    url: https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/
defis:
  - affirmation: "Le domaine se teste avec des doublures de ses contrats."
    reponse: vrai
    explication: "Aucune base n'est nécessaire."
    phrase: "Le domaine se teste avec des doublures."
  - affirmation: "Le domaine peut importer librement les classes d'infrastructure."
    reponse: faux
    explication: "La dépendance irait vers l'extérieur."
    phrase: "Faire importer une classe d'infrastructure par le domaine."
---

## Définition

L'Onion Architecture organise le code en anneaux où **les dépendances pointent toujours vers le centre**, occupé par le domaine. Base de données, web et frameworks restent à l'extérieur, donc remplaçables en test.

## Analogie

Un fruit à noyau : la chair entoure le noyau, mais le noyau n'a pas besoin d'elle pour exister.

## En Java

```java
import java.util.Optional;
// centre : le domaine définit son contrat
interface Comptes {
    Optional<Integer> solde(String id);
}

class Retrait {
    private final Comptes comptes; // l'implémentation SQL vit dans l'anneau externe
    Retrait(Comptes comptes) { this.comptes = comptes; }

    boolean possible(String id, int montant) {
        return comptes.solde(id).orElse(0) >= montant;
    }
}
```

## Pièges courants

- Faire importer une classe d'infrastructure par le domaine.
- Multiplier les couches pour une petite application.

## À retenir

- Les dépendances vont vers l'intérieur.
- Le domaine se teste avec des doublures.
