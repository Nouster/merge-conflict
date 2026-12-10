---
mot: NOSNIFF
titre: "X-Content-Type-Options: nosniff"
niveau: 3
voir_aussi: [CSP, CLICKJACKING, HSTS]
docs:
  - titre: MDN – X-Content-Type-Options
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options
defis:
  - affirmation: "`nosniff` chiffre le contenu des fichiers."
    reponse: faux
    explication: "Il empêche le navigateur de deviner leur type."
    phrase: "Avec `nosniff`, le type annoncé fait foi."
  - affirmation: "Avec `nosniff`, un fichier annoncé en texte ne sera pas exécuté comme script."
    reponse: vrai
    explication: "Le type annoncé fait foi."
    phrase: "Un fichier servi en texte ne sera pas exécuté comme script."
---

## Définition

L'en-tête **`X-Content-Type-Options: nosniff`** interdit au navigateur de **deviner** le type d'un fichier à partir de son contenu. Seul le `Content-Type` annoncé compte. Un fichier envoyé par un utilisateur et servi en `text/plain` ne pourra pas être exécuté comme script.

## Analogie

Un douanier qui s'en tient à l'étiquette officielle du colis, sans faire de suppositions.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/plain
X-Content-Type-Options: nosniff
```

## Pièges courants

- Servir les fichiers envoyés par les utilisateurs sans type précis et sans `nosniff`.
- Annoncer un mauvais `Content-Type` puis ajouter `nosniff` : le fichier ne marche plus.

## À retenir

- Avec `nosniff`, le type annoncé fait foi.
- Un fichier servi en texte ne sera pas exécuté comme script.
