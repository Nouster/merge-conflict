---
mot: URL
titre: "URL"
niveau: 1
voir_aussi: ["URI", "PATH"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une URL contient un protocole, un hôte et un chemin."
    reponse: vrai
    explication: "Ce sont les trois parties principales d'une URL."
    phrase: "Une URL indique où aller"
  - affirmation: "Une URL ne peut pas contenir de paramètres de requête."
    reponse: faux
    explication: "Elle peut en contenir, après le point d'interrogation."
    phrase: "Oublier le protocole : `https://` en fait partie."
---

## Définition

Adresse complète d'une ressource, avec son **protocole**, son hôte et son chemin.

## Analogie

Comme l'adresse postale complète : pays, ville, rue et numéro.

## En pratique

```text
https://exemple.com/chats?id=3 # URL complète
```

## Pièges courants

- Oublier le protocole : `https://` en fait partie.
- Y mettre un mot de passe : elle finit dans l'historique et les journaux.

## À retenir

- Une URL indique où aller
- Elle contient un protocole
