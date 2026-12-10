---
mot: RENOUVELER
titre: Renouveler l'identifiant de session
niveau: 2
voir_aussi: [FIXATION, INVALIDER, ROLE]
docs:
  - titre: OWASP – Session Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
defis:
  - affirmation: "On garde le même identifiant de session quand un utilisateur devient administrateur."
    reponse: faux
    explication: "On le renouvelle aussi à ce moment."
    phrase: "On le renouvelle aussi à chaque changement de droits."
  - affirmation: "Renouveler l'identifiant à la connexion bloque la fixation de session."
    reponse: vrai
    explication: "L'ancien devient inutile."
    phrase: "On renouvelle l'identifiant à la connexion pour bloquer la fixation."
---

## Définition

**Renouveler** l'identifiant de session, c'est en créer un nouveau en gardant les données de la session. On le fait **à la connexion** et à chaque **changement de droits**. L'ancien identifiant, peut-être connu d'un attaquant, ne vaut plus rien.

## Analogie

Changer les serrures en emménageant : l'ancien locataire a peut-être gardé un double.

## En Java

```java
import java.util.UUID;

class Exemple {
    static String apresConnexion(String ancienId) {
        String nouveau = UUID.randomUUID().toString();   // nouvel identifiant, l'ancien est jeté
        return nouveau;
    }
}
```

## Pièges courants

- Garder l'identifiant d'avant la connexion.
- Oublier de renouveler quand l'utilisateur obtient plus de droits.

## À retenir

- On renouvelle l'identifiant à la connexion pour bloquer la fixation.
- On le renouvelle aussi à chaque changement de droits.
