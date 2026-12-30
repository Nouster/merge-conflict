---
mot: INDENT
titre: "Indentation"
niveau: 1
voir_aussi: ["PREFIX", "KEY"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "En YAML, on indente avec des espaces."
    reponse: vrai
    explication: "Les tabulations ne sont pas autorisées."
    phrase: "Des espaces, pas des tabulations"
  - affirmation: "En YAML, l'indentation est purement décorative."
    reponse: faux
    explication: "Elle définit la structure, donc elle compte."
    phrase: "Utiliser une tabulation : YAML n'accepte que les espaces."
---

## Définition

L'**indentation** montre quels éléments dépendent d'un parent dans un fichier YAML.

## Analogie

Comme les sous-dossiers décalés dans un explorateur de fichiers.

## En pratique

```yaml
server:
  port: 8080 # indenté de deux espaces sous server
```

## Pièges courants

- Utiliser une tabulation : YAML n'accepte que les espaces.
- Décaler une ligne d'un espace : elle change de parent ou le fichier est refusé.

## À retenir

- Des espaces, pas des tabulations
- Un bloc enfant est plus indenté que son parent
