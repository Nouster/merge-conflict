---
mot: PLAFOND
titre: Limite de taille
niveau: 3
voir_aussi: [DURCISSEMENT, DDOS, CAPTCHA]
docs:
  - titre: OWASP – File Upload Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
defis:
  - affirmation: "Sans plafond, le serveur gère n'importe quelle taille sans risque."
    reponse: faux
    explication: "Une requête énorme peut épuiser mémoire ou disque."
    phrase: "Une requête énorme peut épuiser mémoire ou disque."
  - affirmation: "Un plafond sur la taille des envois protège la mémoire et le disque."
    reponse: vrai
    explication: "Au-delà, refus."
    phrase: "Un plafond fait refuser ce qui dépasse."
---

## Définition

Un **plafond** fixe une **limite haute** : taille d'une requête, d'un fichier envoyé, nombre d'éléments par page, profondeur d'un JSON. Sans lui, une seule requête énorme peut **épuiser** la mémoire ou le disque. Au-delà, le serveur refuse avec `413 Content Too Large`.

## Analogie

La hauteur maximale à l'entrée d'un parking : les camions trop hauts restent dehors.

## En pratique

```yaml
# application.yml (Spring Boot)
spring:
  servlet:
    multipart:
      max-file-size: 5MB
      max-request-size: 6MB
```

## Pièges courants

- Accepter des fichiers sans taille maximale.
- Laisser un client demander `?taille=1000000` éléments par page.

## À retenir

- Une requête énorme peut épuiser mémoire ou disque.
- Un plafond fait refuser ce qui dépasse.
