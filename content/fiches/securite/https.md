---
mot: HTTPS
titre: HTTPS
niveau: 1
voir_aussi: [TLS, CERTIFICAT, CHIFFRER]
docs:
  - titre: MDN – HTTPS (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/HTTPS
defis:
  - affirmation: "Le cadenas du navigateur prouve que le site est honnête."
    reponse: faux
    explication: "Il prouve que la connexion est chiffrée ; un site d'hameçonnage peut l'avoir."
    phrase: "Croire que le cadenas prouve qu'un site est honnête : il prouve seulement que la connexion est chiffrée."
  - affirmation: "Avec HTTPS, un réseau Wi-Fi public ne peut pas lire le contenu des échanges."
    reponse: vrai
    explication: "Le contenu est chiffré entre le navigateur et le serveur."
    phrase: "Contenu chiffré et intègre sur le trajet."
---

## Définition

**HTTPS** est HTTP **dans une connexion chiffrée** par TLS. Personne sur le trajet (Wi-Fi public, opérateur) ne peut lire ni modifier les échanges, et le certificat prouve que tu parles bien au bon domaine.

## Analogie

Une lettre dans un coffre fermé : le facteur la transporte sans pouvoir la lire ni la remplacer.

## En pratique

```http
GET /compte HTTP/1.1
Host: www.exemple.fr

HTTP/1.1 301 Moved Permanently
Location: https://www.exemple.fr/compte
```

## Pièges courants

- Croire que le cadenas prouve qu'un site est honnête : il prouve seulement que la connexion est chiffrée.
- Laisser une page en HTTP « parce qu'il n'y a rien de sensible » : un tiers peut y injecter du contenu.

## À retenir

- Contenu chiffré et intègre sur le trajet.
- Le cadenas ne dit rien de l'honnêteté du site.
