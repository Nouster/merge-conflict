---
mot: CLOSE
titre: "Fermeture de ressource"
niveau: 2
voir_aussi: ["LONG", "EXPIRY"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "try-with-resources ferme automatiquement la ressource en fin de bloc."
    reponse: vrai
    explication: "Le langage appelle la fermeture même en cas d'exception."
    phrase: "Libérer les ressources dès la fin de l'usage."
  - affirmation: "Une ressource se libère toute seule dès qu'on ne la référence plus."
    reponse: faux
    explication: "Java n'attend pas la fin de la référence pour fermer."
    phrase: "Oublier de fermer une ressource : les connexions finissent par manquer."
---

## Définition

Action qui **termine** une session ou un flux et **libère** les ressources associées, comme la connexion ou le fichier.

## Analogie

Comme éteindre la lumière en quittant une pièce, pour ne pas gaspiller l'énergie.

## En Java

```java
try (InputStream flux = new FileInputStream("data.txt")) {
    flux.read(); // fermé automatiquement en sortie du bloc
}
```

## Pièges courants

- Oublier de fermer une ressource : les connexions finissent par manquer.
- Une ressource fermée ne peut plus être lue.

## À retenir

- Libérer les ressources dès la fin de l'usage.
- try-with-resources s'en charge automatiquement.
