---
mot: DNS
titre: DNS (Domain Name System)
niveau: 2
voir_aussi: [PHARMING, POISONING, HTTPS]
docs:
  - titre: MDN – DNS
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "Les requêtes DNS classiques sont chiffrées."
    reponse: faux
    explication: "Elles circulent en clair par défaut."
    phrase: "DoH ou DoT chiffrent les requêtes DNS."
  - affirmation: "Le DNS traduit un nom de domaine en adresse IP."
    reponse: vrai
    explication: "C'est son rôle principal."
    phrase: "Le DNS est l'annuaire des noms de domaine."
---

## Définition

Le **DNS** est le système réparti qui **traduit les noms de domaine en adresses**. Comme tout commence par lui, une réponse falsifiée envoie l'utilisateur au mauvais endroit.

## Analogie

Le répertoire du téléphone : tu touches un nom, il compose le numéro, que tu ne vérifies pas.

## En pratique

```bash
dig example.com A +short
dig example.com MX +short    # serveurs de courrier
```

## Pièges courants

- Laisser un enregistrement pointer vers un service supprimé (subdomain takeover).
- Croire que DNSSEC chiffre les requêtes : il les authentifie.

## À retenir

- DoH ou DoT chiffrent les requêtes DNS.
- Le DNS est l'annuaire des noms de domaine.
- Nom vers adresse.
- DNSSEC signe, DoH et DoT chiffrent.
