---
mot: DETOURNER
titre: Détournement de session
niveau: 2
voir_aussi: [XSS, HTTPONLY, SECURE]
docs:
  - titre: OWASP – Session hijacking attack
    url: https://owasp.org/www-community/attacks/Session_hijacking_attack
defis:
  - affirmation: "Pour détourner une session, il faut connaître le mot de passe."
    reponse: faux
    explication: "Le cookie suffit."
    phrase: "Un cookie volé ouvre la session sans mot de passe."
  - affirmation: "Un cookie volé ouvre la session sans aucun mot de passe."
    reponse: vrai
    explication: "Il prouve déjà la connexion."
    phrase: "HttpOnly, Secure et des sessions courtes limitent le risque."
---

## Définition

**Détourner** une session (session hijacking), c'est **voler le cookie** de session d'un utilisateur connecté pour l'utiliser à sa place. Le cookie suffit : plus besoin du mot de passe ni de la double authentification. Il est volé par XSS, sur un réseau non chiffré ou par un logiciel espion.

## Analogie

Prendre le bracelet d'un festivalier : on entre sans billet.

## En pratique

```bash
# Rejouer un cookie volé : le serveur croit parler à la victime
curl -s -H "Cookie: SESSION=8f2a91" https://exemple.fr/mon-compte
```

## Pièges courants

- Croire que la double authentification protège une session déjà ouverte.
- Laisser le cookie lisible par JavaScript ou envoyé en HTTP.

## À retenir

- Un cookie volé ouvre la session sans mot de passe.
- HttpOnly, Secure et des sessions courtes limitent le risque.
