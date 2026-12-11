---
mot: VALIDATION
titre: Validation
niveau: 1
voir_aussi: [ASSERTION, UNITAIRE, ATTENDU]
docs:
  - titre: Wikipédia – Vérification et validation
    url: https://fr.wikipedia.org/wiki/V%C3%A9rification_et_validation
defis:
  - affirmation: "Du code bien vérifié est forcément utile."
    reponse: faux
    explication: "Il peut répondre parfaitement à la mauvaise question."
    phrase: "Croire que du code bien vérifié est forcément utile : il peut répondre parfaitement à la mauvaise question."
  - affirmation: "La validation demande si l'on fait le bon produit."
    reponse: vrai
    explication: "La vérification, s'il est bien fait."
    phrase: "Validation : le bon produit."
---

## Définition

La **validation** répond à la question : « construit-on **le bon produit** ? », c'est-à-dire ce dont l'utilisateur a besoin. La **vérification** répond à : « construit-on **le produit correctement** ? », conforme à sa spécification. Les tests automatisés servent les deux : tests unitaires plutôt pour vérifier, tests d'acceptation plutôt pour valider.

## Analogie

Un tailleur vérifie que le costume respecte les mesures prises (vérification). Puis le client l'essaie et dit s'il lui va vraiment (validation).

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class Livraison {
    static int frais(int montantPanier) {
        return montantPanier >= 50 ? 0 : 5;
    }
}

class LivraisonTest {
    // Le besoin du client, écrit comme un test : c'est lui qui valide la règle
    @Test
    @DisplayName("livraison offerte dès 50 € d'achats")
    void livraisonOfferte() {
        assertEquals(0, Livraison.frais(50));
        assertEquals(5, Livraison.frais(49));
    }
}
```

## Pièges courants

- Croire que du code bien vérifié est forcément utile : il peut répondre parfaitement à la mauvaise question.
- Écrire les tests uniquement à partir du code, sans revenir au besoin.
- Confondre les deux mots, qui posent deux questions différentes.

## À retenir

- Validation : le bon produit.
- Vérification : le produit bien fait.
- Écrire certains tests avec les mots du besoin.
