---
mot: DOUBLURE
titre: Doublure de test
niveau: 2
voir_aussi: [MOCK, STUB, SPY, BOUCHON]
docs:
  - titre: Martin Fowler – Test Double
    url: https://martinfowler.com/bliki/TestDouble.html
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "« Mock » est le bon nom pour toutes les doublures."
    reponse: faux
    explication: "Il y a cinq familles : dummy, stub, spy, mock, fake."
    phrase: "Cinq familles : dummy, stub, spy, mock, fake."
  - affirmation: "Remplacer trop de dépendances peut faire qu'un test ne vérifie plus rien de réel."
    reponse: vrai
    explication: "Choisir la doublure la plus simple qui suffit."
    phrase: "Remplacer tant de dépendances que le test ne vérifie plus rien de réel."
---

## Définition

Une **doublure de test** (*test double*) remplace une vraie dépendance pendant un test. Gerard Meszaros en distingue cinq : le **dummy** (passé mais jamais utilisé), le **stub** (réponses toutes prêtes), le **spy** (enregistre les appels), le **mock** (vérifie les appels attendus) et le **fake** (une vraie implémentation simplifiée, comme une base en mémoire).

## Analogie

La doublure d'un acteur au cinéma : elle prend sa place pour les scènes dangereuses ou coûteuses, et le spectateur ne voit pas la différence.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.Test;

interface Utilisateurs {
    void enregistrer(String id, String nom);
    Optional<String> nom(String id);
}

// Un fake : une vraie implémentation, mais en mémoire au lieu d'une base de données
class UtilisateursEnMemoire implements Utilisateurs {
    private final Map<String, String> donnees = new HashMap<>();

    public void enregistrer(String id, String nom) { donnees.put(id, nom); }
    public Optional<String> nom(String id) { return Optional.ofNullable(donnees.get(id)); }
}

class Annuaire {
    private final Utilisateurs utilisateurs;

    Annuaire(Utilisateurs utilisateurs) { this.utilisateurs = utilisateurs; }

    String afficher(String id) {
        return utilisateurs.nom(id).orElse("(inconnu)");
    }
}

class AnnuaireTest {
    @Test
    void afficheUnInconnu() {
        Annuaire annuaire = new Annuaire(new UtilisateursEnMemoire());
        assertEquals("(inconnu)", annuaire.afficher("42"));
    }
}
```

## Pièges courants

- Utiliser « mock » pour toutes les doublures : on perd la distinction utile entre vérifier un appel et fournir une réponse.
- Remplacer tant de dépendances que le test ne vérifie plus rien de réel.
- Laisser une doublure diverger du vrai composant (prévoir des tests de contrat).

## À retenir

- Cinq familles : dummy, stub, spy, mock, fake.
- Une interface rend toute doublure facile.
- Choisir la plus simple qui suffit.
