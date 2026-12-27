---
mot: BASENAME
titre: "basename"
niveau: 3
voir_aussi: [CONTAINS]
docs:
  - titre: "Terraform – Fonction basename"
    url: https://developer.hashicorp.com/terraform/language/functions/basename
defis:
  - affirmation: "`basename` renvoie le chemin des dossiers parents."
    reponse: faux
    explication: "C'est le rôle de `dirname` : `basename` garde le dernier élément."
    phrase: "Le confondre avec `dirname`, qui renvoie tout sauf le dernier élément."
  - affirmation: "`basename` fonctionne même si le fichier n'existe pas."
    reponse: vrai
    explication: "Elle découpe une chaîne sans lire le disque."
    phrase: "Elle traite le texte du chemin, pas le fichier."
---

## Définition

**`basename`** reçoit un chemin et ne garde que son **dernier élément**. Elle sert à nommer une ressource d'après un fichier ou un dossier.

## Analogie

Lire seulement le nom sur une adresse, sans la ville ni la rue.

## En pratique

```hcl
output "nom" {
  value = basename("conf/app/nginx.conf") # "nginx.conf"
}
```

## Pièges courants

- Le confondre avec `dirname`, qui renvoie tout sauf le dernier élément.
- Croire qu'elle vérifie que le chemin existe : elle ne lit rien.

## À retenir

- Elle traite le texte du chemin, pas le fichier.
- `dirname` donne le reste du chemin.
