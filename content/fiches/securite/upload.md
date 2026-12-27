---
mot: UPLOAD
titre: Envoi de fichier
niveau: 2
voir_aussi: [MIME, TRAVERSAL, ANTIVIRUS]
docs:
  - titre: OWASP – File Upload
    url: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
defis:
  - affirmation: "Vérifier l'extension suffit à sécuriser un envoi de fichier."
    reponse: faux
    explication: "Contenu, taille, nom et emplacement comptent aussi."
    phrase: "Un envoi se contrôle sur plusieurs points."
  - affirmation: "Renommer le fichier reçu côté serveur est une bonne pratique."
    reponse: vrai
    explication: "Cela évite les noms piégés."
    phrase: "Le serveur choisit lui-même le nom de stockage."
---

## Définition

L'**upload** est l'envoi d'un fichier au serveur. C'est une **entrée non fiable** : il faut limiter la taille, contrôler le type réel, choisir le nom et stocker hors de la zone exécutable.

## Analogie

Un guichet qui accepte des paquets : on les pèse, on les réétiquette et on les range à part.

## En pratique

```yaml
spring:
  servlet:
    multipart:
      max-file-size: 5MB      # borne par fichier
      max-request-size: 10MB
```

## Pièges courants

- Garder le nom fourni par le client, qui peut contenir `../`.
- Stocker les fichiers dans le dossier servi et exécutable.

## À retenir

- Un envoi se contrôle sur plusieurs points.
- Le serveur choisit lui-même le nom de stockage.
- Taille, type, nom, emplacement.
- Le fichier reçu n'est jamais de confiance.
