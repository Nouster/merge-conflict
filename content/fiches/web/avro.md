---
mot: AVRO
titre: "Apache Avro"
niveau: 2
voir_aussi: [FIELDS, DTO]
docs:
  - titre: "Documentation Apache Avro"
    url: https://avro.apache.org/docs/
defis:
  - affirmation: "Des données Avro binaires ne sont pas interprétables sans leur schéma."
    reponse: vrai
    explication: "Le binaire ne contient que les valeurs ; le schéma donne leur sens."
    phrase: "Lire des données Avro sans leur schéma : le binaire seul n'est pas interprétable."
  - affirmation: "Un schéma Avro peut changer n'importe comment sans effet sur les lecteurs."
    reponse: faux
    explication: "Un changement incompatible casse les lecteurs qui attendent l'ancien schéma."
    phrase: "Changer le schéma sans règle de compatibilité : les anciens lecteurs peuvent échouer."
---

## Définition

**Avro** est un format de sérialisation binaire compact, dont le schéma est décrit en JSON. Le schéma donne le nom et le type de chaque champ, ce qui rend les données très compactes.

## Analogie

Un formulaire pré-imprimé : seules les valeurs sont écrites, car le modèle est connu de tous.

## En pratique

```json
{
  "type": "record",
  "name": "Utilisateur",
  "fields": [{"name": "id", "type": "long"}, {"name": "nom", "type": "string"}]
}
```

## Pièges courants

- Changer le schéma sans règle de compatibilité : les anciens lecteurs peuvent échouer.
- Lire des données Avro sans leur schéma : le binaire seul n'est pas interprétable.

## À retenir

- Avro = binaire compact + schéma JSON.
- Le schéma doit évoluer selon des règles de compatibilité.
