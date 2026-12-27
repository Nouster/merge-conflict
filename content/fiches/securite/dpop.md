---
mot: DPOP
titre: "DPoP"
niveau: 3
voir_aussi: [OAUTH, TOKEN, JWT, MTLS]
docs:
  - titre: "RFC 9449 – DPoP"
    url: https://www.rfc-editor.org/rfc/rfc9449
defis:
  - affirmation: "Avec DPoP, un jeton volé suffit à appeler l'API."
    reponse: faux
    explication: "Il faut aussi la clé privée du client."
    phrase: "DPoP lie le jeton à une clé."
  - affirmation: "Une preuve DPoP est signée pour chaque requête."
    reponse: vrai
    explication: "Elle mentionne la méthode et l'adresse appelées."
    phrase: "DPoP exige une preuve à chaque appel."
---

## Définition

**DPoP** (*Demonstrating Proof of Possession*) **lie un jeton OAuth à la clé du client**. À chaque requête, le client signe une petite preuve : un jeton intercepté **ne suffit plus**.

## Analogie

Une carte bancaire qui exige le code : la trouver dans la rue ne suffit pas.

## En pratique

```http
GET /profil HTTP/1.1
Host: api.exemple.fr
Authorization: DPoP eyJhbGciOiJFUzI1NiJ9.abc.def
DPoP: eyJ0eXAiOiJkcG9wK2p3dCJ9.ghi.jkl
```

## Pièges courants

- Ne pas vérifier la méthode, l'URL et la date de la preuve.
- Stocker la clé privée là où un script peut l'exporter.

## À retenir

- DPoP lie le jeton à une clé.
- DPoP exige une preuve à chaque appel.
- Jeton lié à une clé.
