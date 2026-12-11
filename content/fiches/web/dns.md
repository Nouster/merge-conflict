---
mot: DNS
titre: DNS
niveau: 1
voir_aussi: [URL, PORT, INTERNET]
docs:
  - titre: MDN – Qu'est-ce qu'un nom de domaine ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name
defis:
  - affirmation: "Le DNS transporte les pages web jusqu'au navigateur."
    reponse: faux
    explication: "Il ne donne que l'adresse IP ; la page arrive ensuite par HTTP."
    phrase: "Croire que le DNS transporte les pages : il ne donne que l'adresse."
  - affirmation: "Un changement DNS peut mettre du temps à être vu partout."
    reponse: vrai
    explication: "Les caches gardent l'ancienne réponse jusqu'à la fin de sa durée de vie (TTL)."
    phrase: "Changer un enregistrement et s'étonner que rien ne bouge : les caches gardent l'ancienne valeur jusqu'à la fin du TTL."
---

## Définition

Le **DNS** (Domain Name System) traduit un **nom de domaine** (`api.exemple.fr`) en **adresse IP**, la seule chose que le réseau sait joindre. Chaque réponse est gardée en cache pendant une durée de vie (TTL).

## Analogie

Le répertoire de ton téléphone : tu choisis « Maman », il compose le numéro pour toi.

## En pratique

```bash
# Quelle adresse IP se cache derrière ce nom ?
dig +short api.exemple.fr
# → 203.0.113.10
```

## Pièges courants

- Changer un enregistrement et s'étonner que rien ne bouge : les caches gardent l'ancienne valeur jusqu'à la fin du TTL.
- Croire que le DNS transporte les pages : il ne donne que l'adresse.

## À retenir

- Nom de domaine → adresse IP.
- Les réponses sont gardées en cache (TTL).
