---
mot: APACHE
titre: "Apache HTTP Server"
niveau: 1
voir_aussi: [TLS, FTP, OUTAGE]
docs:
  - titre: "httpd.apache.org – Apache HTTP Server"
    url: https://httpd.apache.org/docs/
defis:
  - affirmation: "Apache peut servir des fichiers et relayer des requêtes."
    reponse: vrai
    explication: "Il se règle par fichiers de configuration et modules."
    phrase: "Il sert des fichiers et relaie des requêtes."
  - affirmation: "Le serveur Apache et la fondation Apache sont la même chose."
    reponse: faux
    explication: "Laisser les modules inutiles activés élargit la surface d'attaque."
    phrase: "Le serveur Apache n'est pas la fondation Apache : elle héberge aussi bien d'autres projets."
---

## Définition

**Apache** (`httpd`) est un serveur web qui envoie les pages aux navigateurs. Il se règle par fichiers de configuration et modules.

## Analogie

Un guichet qui sert chaque demande de document.

## En pratique

```text
Listen 80
DocumentRoot "/var/www/html"
```

## Pièges courants

- Le serveur Apache n'est pas la fondation Apache : elle héberge aussi bien d'autres projets.
- Laisser les modules inutiles activés élargit la surface d'attaque.

## À retenir

- Il sert des fichiers et relaie des requêtes.
- Il s'étend par modules.
