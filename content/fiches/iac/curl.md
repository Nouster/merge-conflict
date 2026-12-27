---
mot: CURL
titre: curl
niveau: 2
voir_aussi: [URI]
docs:
  - titre: curl – Manuel
    url: https://curl.se/docs/manpage.html
defis:
  - affirmation: "`curl` suit les redirections sans option."
    reponse: faux
    explication: "Il faut `-L`."
    phrase: "Croire qu'une erreur 404 fait échouer la commande : il faut `-f`."
  - affirmation: "`curl` peut envoyer une requête HTTP depuis le terminal."
    reponse: vrai
    explication: "C'est son usage principal."
    phrase: "`-f` pour échouer sur les erreurs HTTP."
---

## Définition

**`curl`** envoie une **requête vers une adresse** depuis le terminal et affiche la réponse. Pratique pour tester une API ou télécharger un fichier.

## Analogie

Un coursier qu'on envoie chercher une réponse à une adresse précise.

## En pratique

```bash
curl https://example.com
curl -fsSL -o page.html https://example.com   # -f : échoue sur erreur HTTP
```

## Pièges courants

- Croire qu'une erreur 404 fait échouer la commande : il faut `-f`.
- Oublier `-L` : les redirections ne sont pas suivies.

## À retenir

- `-f` pour échouer sur les erreurs HTTP.
- `-L` pour suivre les redirections.
