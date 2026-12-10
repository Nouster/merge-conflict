---
mot: INVALIDER
titre: Invalider une session
niveau: 2
voir_aussi: [DECONNEXION, RENOUVELER, JWT]
docs:
  - titre: OWASP – Session Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
defis:
  - affirmation: "Un JWT se révoque aussi facilement qu'une session serveur."
    reponse: faux
    explication: "Il reste valable jusqu'à son expiration."
    phrase: "Un JWT reste valable jusqu'à son expiration sans liste de révocation."
  - affirmation: "Invalider une session la rend inutilisable, même si le cookie existe encore."
    reponse: vrai
    explication: "Le serveur l'a oubliée."
    phrase: "Une session invalidée est inutilisable, même avec le cookie."
---

## Définition

**Invalider** une session, c'est la rendre **inutilisable côté serveur** : le cookie peut encore exister, mais il ne correspond plus à rien. On le fait à la déconnexion, après un changement de mot de passe ou un soupçon de vol. Avec des jetons sans état comme les JWT, il faut une liste de révocation ou des durées courtes.

## Analogie

Annuler une carte bancaire : la carte existe toujours, mais plus aucun paiement ne passe.

## En Java

```java
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

class Exemple {
    static final Map<String, String> SESSIONS = new ConcurrentHashMap<>();

    static void invalider(String idSession) {
        SESSIONS.remove(idSession);   // le cookie existe encore, mais ne mène plus à rien
    }
}
```

## Pièges courants

- Changer le mot de passe sans invalider les sessions déjà ouvertes.
- Croire qu'un JWT peut être annulé comme une session classique.

## À retenir

- Une session invalidée est inutilisable, même avec le cookie.
- Un JWT reste valable jusqu'à son expiration sans liste de révocation.
