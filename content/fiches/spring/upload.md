---
mot: UPLOAD
titre: "Envoi de fichier (upload)"
niveau: 2
voir_aussi: ["CONFLICT", "LOB"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un upload va du navigateur vers le serveur."
    reponse: vrai
    explication: "Le sens est client vers serveur."
    phrase: "Du client vers le serveur"
  - affirmation: "Un upload fait descendre un fichier du serveur."
    reponse: faux
    explication: "C'est un téléchargement."
    phrase: "Le confondre avec le téléchargement : l'upload va du navigateur vers le serveur."
---

## Définition

Un **upload** envoie un fichier du navigateur vers le serveur, généralement en `multipart/form-data`.

## Analogie

Comme joindre une pièce à un e-mail avant de l'envoyer.

## En Java

```java
@PostMapping("/fichiers")
public String envoyer(@RequestParam MultipartFile fichier) { // fichier reçu du client
    return fichier.getOriginalFilename();
}
```

## Pièges courants

- Le confondre avec le téléchargement : l'upload va du navigateur vers le serveur.
- Oublier la limite de taille : Boot refuse par défaut un fichier de plus de 1 Mo.

## À retenir

- Du client vers le serveur
- Limite de taille à configurer
