---
mot: ELEVATION
titre: Élévation de privilèges
niveau: 2
voir_aussi: [PRIVILEGE, IDOR, MOINDRE]
docs:
  - titre: OWASP – Broken Access Control
    url: https://owasp.org/Top10/A01_2021-Broken_Access_Control/
defis:
  - affirmation: "L'élévation de privilèges est forcément verticale."
    reponse: faux
    explication: "Elle peut être horizontale."
    phrase: "Elle est verticale ou horizontale."
  - affirmation: "Ajouter `\"role\": \"admin\"` dans un formulaire de profil peut mener à une élévation."
    reponse: vrai
    explication: "Si le serveur l'accepte."
    phrase: "Ajouter un champ « role » dans une requête peut mener à une élévation."
---

## Définition

Une **élévation de privilèges** permet d'obtenir **plus de droits** que prévu. **Verticale** : un simple utilisateur devient administrateur. **Horizontale** : il agit sur les données d'un autre utilisateur de même niveau. Elle vient souvent d'un contrôle oublié côté serveur.

## Analogie

Un visiteur qui trouve un badge du personnel et entre dans les bureaux.

## En pratique

```http
PATCH /profil HTTP/1.1
Content-Type: application/json

{"pseudo": "lea", "role": "admin"}
```

## Pièges courants

- Accepter tous les champs envoyés dans une mise à jour de profil.
- Cacher le bouton admin dans l'interface sans vérifier côté serveur.

## À retenir

- Ajouter un champ « role » dans une requête peut mener à une élévation.
- Elle est verticale ou horizontale.
