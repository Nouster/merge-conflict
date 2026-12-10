---
mot: PERMISSION
titre: Permission
niveau: 2
voir_aussi: [RBAC, ROLE, ACL]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Vérifier le rôle « admin » vaut mieux que vérifier une permission précise."
    reponse: faux
    explication: "La permission est plus fine et plus stable."
    phrase: "Le code vérifie des permissions plutôt que des rôles."
  - affirmation: "Une permission décrit une action sur un type de ressource."
    reponse: vrai
    explication: "`facture:supprimer`."
    phrase: "Une permission décrit une action sur un type de ressource."
---

## Définition

Une **permission** est un droit **élémentaire** : une action sur un type de ressource, comme `facture:lire` ou `facture:supprimer`. Le code vérifie des permissions, et on les **regroupe** dans des rôles. Ajouter un rôle ne demande alors pas de toucher au code.

## Analogie

Une clé précise sur un trousseau : celle de la cave, celle du garage.

## En Java

```java
import java.util.Set;

class Exemple {
    static void supprimerFacture(Set<String> permissions, long id) {
        if (!permissions.contains("facture:supprimer"))   // on teste la permission, pas le rôle
            throw new SecurityException("accès refusé");
    }
}
```

## Pièges courants

- Tester `role == "admin"` partout dans le code.
- Donner toutes les permissions à un rôle « pour aller plus vite ».

## À retenir

- Le code vérifie des permissions plutôt que des rôles.
- Une permission décrit une action sur un type de ressource.
