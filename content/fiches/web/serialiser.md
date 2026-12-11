---
mot: SERIALISER
titre: Sérialiser
niveau: 2
voir_aussi: [RESSOURCE, VERSIONING]
docs:
  - titre: MDN – Sérialisation (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/Serialization
defis:
  - affirmation: "Sérialiser un objet entier, tel quel, est sans risque."
    reponse: faux
    explication: "Un mot de passe ou un champ interne peut se retrouver dans la réponse."
    phrase: "Sérialiser tout l'objet sans réfléchir : un mot de passe ou un champ interne se retrouve dans la réponse."
  - affirmation: "Désérialiser, c'est reconstruire un objet à partir du JSON."
    reponse: vrai
    explication: "C'est l'inverse de sérialiser."
    phrase: "Objet → JSON : sérialiser ; JSON → objet : désérialiser."
---

## Définition

**Sérialiser**, c'est transformer un objet en mémoire (par exemple un `Livre` en Java) en **texte ou en octets**, souvent en JSON, pour l'envoyer sur le réseau ou l'enregistrer. **Désérialiser**, c'est l'inverse : relire le JSON pour reconstruire l'objet.

## Analogie

Démonter un meuble pour l'expédier dans un carton avec sa notice, puis le remonter chez le destinataire.

## En pratique

```json
{
  "id": 42,
  "titre": "Les Misérables",
  "parution": "1862-04-03",
  "prix": 9.9
}
```

## Pièges courants

- Sérialiser tout l'objet sans réfléchir : un mot de passe ou un champ interne se retrouve dans la réponse.
- Laisser les dates au format par défaut : chaque client les lit différemment ; préférer ISO 8601 (`1862-04-03`).
- Désérialiser sans valider : un champ manquant donne un objet à moitié rempli.

## À retenir

- Objet → JSON : sérialiser ; JSON → objet : désérialiser.
- Choisir ce qui sort, ne pas tout exposer.
- Dates en ISO 8601.
