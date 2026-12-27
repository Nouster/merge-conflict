---
mot: PROPERTIES
titre: "Fichier properties"
niveau: 2
voir_aussi: [ADMIN, PREFIX, EPHEMERAL]
docs:
  - titre: "docs.spring.io – Fichier properties"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Une variable d'environnement peut surcharger un réglage Spring."
    reponse: vrai
    explication: "Un fichier **properties** range des réglages en lignes clé=valeur."
    phrase: "Clé=valeur."
  - affirmation: "Les secrets sont à l'abri dans un fichier versionné."
    reponse: faux
    explication: "Une clé mal écrite est ignorée sans bruit."
    phrase: "Ce fichier versionné n'est pas un coffre : pas de secrets."
---

## Définition

Un fichier **properties** range des réglages en lignes clé=valeur.

## Analogie

La fiche de réglages d'un appareil.

## En pratique

```properties
server.port=8080
logging.level.root=INFO
```

## Pièges courants

- Ce fichier versionné n'est pas un coffre : pas de secrets.
- Une clé mal écrite est ignorée sans bruit.

## À retenir

- Clé=valeur.
- Surchargeable.
