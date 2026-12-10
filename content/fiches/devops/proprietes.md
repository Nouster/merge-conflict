---
mot: PROPRIETES
titre: Fichier de propriétés
niveau: 2
voir_aussi: [PARAMETRAGE, DEFAUT, VARIABLE]
docs:
  - titre: Spring Boot – Externalized Configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "La valeur du fichier `application.properties` gagne toujours."
    reponse: faux
    explication: "Une variable d'environnement passe devant."
    phrase: "Une variable d'environnement passe devant la valeur du fichier."
  - affirmation: "Un fichier `.properties` contient des lignes `clé=valeur`."
    reponse: vrai
    explication: "Une par ligne."
    phrase: "Un fichier `.properties` contient des lignes `clé=valeur`."
---

## Définition

Un **fichier de propriétés** (`application.properties` en Spring) range les réglages en lignes `clé=valeur`. Les variables d'environnement peuvent **remplacer** chaque valeur sans toucher au fichier.

## Analogie

La fiche de réglages collée dans la machine, qu'un technicien peut corriger au feutre.

## En pratique

```bash
cat > application.properties <<'FIN'
server.port=8080
boutique.paiement.actif=false
FIN
SERVER_PORT=9090 java -jar boutique.jar   # remplace server.port
```

## Pièges courants

- Mettre des secrets dans ce fichier, commité avec le code.
- Ne pas savoir quelle source a fourni la valeur active.

## À retenir

- Un fichier `.properties` contient des lignes `clé=valeur`.
- Une variable d'environnement passe devant la valeur du fichier.
