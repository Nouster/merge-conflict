---
mot: XXE
titre: XXE
niveau: 3
voir_aussi: [SAST, PENTEST]
docs:
  - titre: OWASP – XML External Entity Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Une application qui accepte du XML est à l'abri si elle n'affiche pas le fichier reçu."
    reponse: faux
    explication: "Une entité externe peut aussi faire appeler une URL interne ou bloquer le serveur."
    phrase: "Se croire protégé parce qu'on n'affiche pas le XML reçu : l'entité peut aussi faire appeler une URL interne ou bloquer le serveur."
  - affirmation: "Désactiver les DTD dans l'analyseur XML suffit à bloquer les XXE."
    reponse: vrai
    explication: "Sans DTD, pas d'entités."
    phrase: "Parade : désactiver les DTD et les entités externes."
---

## Définition

Une faille **XXE** (XML External Entity) apparaît quand un analyseur XML accepte les **entités externes** déclarées dans le document reçu : l'attaquant lui fait lire un fichier du serveur, appeler une adresse interne ou consommer toute la mémoire.

## Analogie

Une lettre qui dit « recopie ici le contenu du coffre », et un secrétaire qui obéit sans réfléchir.

## En pratique

```http
POST /import HTTP/1.1
Host: www.exemple.fr
Content-Type: application/xml

<?xml version="1.0"?>
<!DOCTYPE commande [<!ENTITY x SYSTEM "file:///etc/passwd">]>
<commande><note>&x;</note></commande>
```

## Pièges courants

- Se croire protégé parce qu'on n'affiche pas le XML reçu : l'entité peut aussi faire appeler une URL interne ou bloquer le serveur.
- Garder les réglages par défaut de l'analyseur : selon le langage, les entités externes sont encore actives.

## À retenir

- Des entités externes qui font lire ou appeler ce qu'on veut.
- Parade : désactiver les DTD et les entités externes.
