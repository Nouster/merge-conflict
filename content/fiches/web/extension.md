---
mot: EXTENSION
titre: EXTENSION
niveau: 1
voir_aussi: [PERMALINK, DOT]
docs:
  - titre: "MDN – Glossaire : MIME type"
    url: https://developer.mozilla.org/en-US/docs/Glossary/MIME_type
defis:
  - affirmation: "L'extension se lit après le dernier point du nom de fichier."
    reponse: vrai
    explication: "Dans `style.css`, l'extension est `css`, après le point."
    phrase: "L'extension se lit après le dernier point du nom de fichier."
  - affirmation: "Une URL sans extension ne peut pas être une page."
    reponse: faux
    explication: "Les URL peuvent être des routes sans extension ; le type est alors donné par Content-Type."
    phrase: "Croire que l'extension est obligatoire pour toutes les URL : une route comme /blog n'en a pas."
---

## Définition

L'**extension** est le suffixe d'un nom de fichier, après le dernier point : `style.css`. Le serveur s'en sert pour choisir le **type MIME** envoyé au navigateur (`text/css`).

## Analogie

Le tampon sur une enveloppe qui indique ce qu'elle contient.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/css
```

## Pièges courants

- Se fier à l'extension pour connaître le vrai contenu : un fichier renommé `.png` peut être du texte.
- Croire que l'extension est obligatoire pour toutes les URL : une route comme /blog n'en a pas.

## À retenir

- Le type MIME envoyé par le serveur prime sur l'extension.
- L'extension se lit après le dernier point du nom de fichier.
