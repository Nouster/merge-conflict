---
mot: "OAUTH"
titre: "OAuth"
niveau: 2
voir_aussi: [SSO, SCOPE]
docs:
  - titre: "Documentation GitHub – OAuth"
    url: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps
defis:
  - affirmation: "Avec OAuth, l'application reçoit ton mot de passe."
    reponse: faux
    explication: "Elle reçoit un jeton."
    phrase: "Accepter les droits demandés sans les lire."
  - affirmation: "Les droits accordés sont affichés."
    reponse: vrai
    explication: "Aucun mot de passe n'est confié."
    phrase: "Aucun mot de passe n'est confié."
---

## Définition

**OAuth** permet à une application d'**agir en ton nom** sans connaître ton mot de passe.

## Analogie

Une clé de voiturier, aux droits limités.

## En pratique

```bash
gh auth login --web
```

## Pièges courants

- Accepter les droits demandés sans les lire.
- Ne jamais retirer les applications oubliées.

## À retenir

- Aucun mot de passe n'est confié.
- L'accès se révoque.
