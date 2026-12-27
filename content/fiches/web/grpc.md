---
mot: GRPC
titre: "Appels de procédure HTTP/2"
niveau: 3
voir_aussi: [ALPN, GRAPHQL]
docs:
  - titre: "MDN – Glossaire : HTTP/2"
    url: https://developer.mozilla.org/en-US/docs/Glossary/HTTP_2
defis:
  - affirmation: "gRPC fonctionne sur HTTP/1.1 classique."
    reponse: faux
    explication: "gRPC s'appuie sur HTTP/2."
    phrase: "Oublier que gRPC demande HTTP/2 : il ne passe pas par un HTTP/1.1 classique."
  - affirmation: "Le fichier `.proto` décrit le contrat."
    reponse: vrai
    explication: "Client et serveur génèrent le code à partir de ce même fichier."
    phrase: "Le fichier `.proto` décrit le contrat."
---

## Définition

**gRPC** appelle des fonctions distantes comme si elles étaient locales, avec des messages binaires Protobuf décrits dans un fichier `.proto`. Il s'appuie sur HTTP/2 et sait envoyer des flux de messages.

## Analogie

Un standard téléphonique : chaque appel suit un formulaire précis, défini à l'avance par les deux interlocuteurs.

## En pratique

```text
service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply);
}
```

## Pièges courants

- Croire que gRPC est lisible à l'œil nu : les messages sont binaires, il faut le `.proto`.
- Oublier que gRPC demande HTTP/2 : il ne passe pas par un HTTP/1.1 classique.

## À retenir

- gRPC s'appuie sur HTTP/2 et des messages Protobuf.
- Le fichier `.proto` décrit le contrat.
