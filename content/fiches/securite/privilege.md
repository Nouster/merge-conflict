---
mot: PRIVILEGE
titre: Moindre privilège
niveau: 3
voir_aussi: [SCOPE, ROTATION, PENTEST]
docs:
  - titre: OWASP – Least Privilege Principle
    url: https://owasp.org/www-community/Access_Control
defis:
  - affirmation: "Donner les droits administrateur à un service évite les erreurs et ne change rien à la sécurité."
    reponse: faux
    explication: "La moindre faille donne alors le contrôle de toute la machine."
    phrase: "Lancer un service en root « pour éviter les problèmes de droits » : la moindre faille donne toute la machine."
  - affirmation: "Un compte de base de données en lecture seule limite les dégâts d'une injection SQL."
    reponse: vrai
    explication: "L'attaquant ne peut ni modifier ni supprimer."
    phrase: "Une base en lecture seule limite les dégâts d'une injection."
---

## Définition

Le **principe du moindre privilège** donne à chaque utilisateur, service ou jeton **uniquement les droits nécessaires** à sa tâche, et pas plus. Une faille ou un compte volé ne donne alors accès qu'à une petite partie du système.

## Analogie

Le stagiaire reçoit le badge de son étage, pas le passe-partout de tout l'immeuble.

## En pratique

```bash
# Le service tourne avec un utilisateur dédié, sans droits d'administrateur
sudo useradd --system --no-create-home api
sudo -u api node server.js
```

## Pièges courants

- Lancer un service en root « pour éviter les problèmes de droits » : la moindre faille donne toute la machine.
- Garder des droits « au cas où » : les accès s'accumulent et ne sont jamais retirés.

## À retenir

- Seulement les droits nécessaires.
- Une base en lecture seule limite les dégâts d'une injection.
- Revoir les droits régulièrement.
