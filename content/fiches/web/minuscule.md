---
mot: MINUSCULE
titre: Chemins en minuscules
niveau: 2
voir_aussi: [KEBAB, CONVENTION, URL]
docs:
  - titre: RFC 3986 – Normalisation des URI
    url: https://www.rfc-editor.org/rfc/rfc3986#section-6.2.2.1
defis:
  - affirmation: "Le chemin d'une URL est insensible à la casse."
    reponse: faux
    explication: "Seul le nom de domaine l'est."
    phrase: "Le chemin d'une URL tient compte de la casse ; le domaine non."
  - affirmation: "Écrire tous les chemins en minuscules évite les doublons."
    reponse: vrai
    explication: "`/Livres` et `/livres` ne se confondent plus."
    phrase: "Tout écrire en minuscules évite les doublons."
---

## Définition

Le **nom de domaine** ignore la casse, mais le **chemin** non : `/Livres` et `/livres` peuvent être deux ressources. Pour éviter les erreurs, on écrit tous les chemins en **minuscules**.

## Analogie

Un code de cadenas : « A » et « a » ne sont pas la même lettre.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: API.Exemple.FR
```

## Pièges courants

- Mettre des majuscules dans les chemins, puis recevoir des 404 selon la façon de taper.
- Croire qu'un serveur traitera toujours `/Livres` comme `/livres`.

## À retenir

- Le chemin d'une URL tient compte de la casse ; le domaine non.
- Tout écrire en minuscules évite les doublons.
