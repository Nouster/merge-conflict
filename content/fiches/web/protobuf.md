---
mot: PROTOBUF
titre: Protocol Buffers (Protobuf)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Protocol Buffers (Protobuf)
  url: https://protobuf.dev/programming-guides/proto3/
defis:
- affirmation: Protobuf a besoin d'un schéma pour interpréter les messages.
  reponse: vrai
  explication: Le numéro d'un champ ne doit plus changer une fois utilisé.
  phrase: Le numéro d'un champ ne doit plus changer une fois utilisé.
- affirmation: On peut renuméroter librement les champs d'un schéma Protobuf en service.
  reponse: faux
  explication: Garder son numéro, sinon les anciens messages sont mal lus.
  phrase: 'Renuméroter un champ existant : garder son numéro, sinon les anciens messages sont mal lus.'
---

## Définition

Protobuf est **un format binaire décrit par un schéma** dans un fichier .proto. Il donne des messages compacts et du code typé, ce qui explique son usage avec gRPC.

## Analogie

Un formulaire aux cases numérotées, on ne transmet que le numéro et la réponse car chacun a le modèle.

## En pratique

```text
syntax = "proto3";
message User {
  int32 id = 1;    // le numéro identifie le champ sur le réseau
  string name = 2;
}
```

## Pièges courants

- Renuméroter un champ existant : garder son numéro, sinon les anciens messages sont mal lus.
- Réutiliser le numéro d'un champ supprimé : le déclarer avec reserved.

## À retenir

- Le numéro d'un champ ne doit plus changer une fois utilisé.
- Le code de lecture est généré à partir du fichier proto.
