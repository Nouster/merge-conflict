---
mot: URI
titre: "URI"
niveau: 1
voir_aussi: ["URL", "PATH"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une URL est un type d'URI qui indique aussi comment accéder à la ressource."
    reponse: vrai
    explication: "L'URL ajoute le protocole, l'hôte et le chemin."
    phrase: "L'URI identifie"
  - affirmation: "Une URI désigne toujours un fichier local uniquement."
    reponse: faux
    explication: "Elle peut désigner une ressource distante."
    phrase: "Croire que toute URI est une adresse web : `urn:isbn:…` en est une aussi."
---

## Définition

Chaîne qui **identifie** une ressource. Une URL est une forme particulière d'URI.

## Analogie

Comme un numéro de dossier qui désigne un document précis.

## En pratique

```text
https://exemple.com/chats/3 # identifiant de ressource
```

## Pièges courants

- Croire que toute URI est une adresse web : `urn:isbn:…` en est une aussi.
- Y mettre un espace ou un accent : il faut les encoder.

## À retenir

- L'URI identifie
- L'URL en est une forme
