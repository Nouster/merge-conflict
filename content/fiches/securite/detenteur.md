---
mot: DETENTEUR
titre: Contrôle du propriétaire
niveau: 2
voir_aussi: [IDOR, PREAUTHORIZE, TENANT]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Être connecté suffit pour lire n'importe quelle commande par son numéro."
    reponse: faux
    explication: "Il faut en être le propriétaire."
    phrase: "Être connecté ne suffit pas : il faut être le propriétaire."
  - affirmation: "Le contrôle du propriétaire se fait côté serveur, à chaque requête."
    reponse: vrai
    explication: "Pas dans l'interface."
    phrase: "Ce contrôle se fait côté serveur, à chaque requête."
---

## Définition

Le contrôle du **détenteur** (ou du propriétaire) vérifie que la ressource demandée **appartient** bien à l'utilisateur connecté. C'est le contrôle le plus souvent **oublié** dans les API, et la cause des failles IDOR. Il se fait **côté serveur**, à chaque requête.

## Analogie

Au vestiaire, on rend le manteau à qui a le bon ticket, pas à qui le désigne du doigt.

## En Java

```java
class Exemple {
    record Commande(long id, String proprietaire) {}

    static Commande lire(Commande c, String utilisateurConnecte) {
        if (!c.proprietaire().equals(utilisateurConnecte))   // la commande est-elle à lui ?
            throw new SecurityException("accès refusé");
        return c;
    }
}
```

## Pièges courants

- Vérifier seulement que l'utilisateur est connecté.
- Faire confiance à un identifiant d'utilisateur envoyé dans la requête.

## À retenir

- Être connecté ne suffit pas : il faut être le propriétaire.
- Ce contrôle se fait côté serveur, à chaque requête.
