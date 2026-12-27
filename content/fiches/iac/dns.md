---
mot: DNS
titre: DNS
niveau: 1
voir_aussi: [DOMAIN, HTTPS]
docs:
  - titre: RFC 1034 – Concepts des noms de domaine
    url: https://datatracker.ietf.org/doc/html/rfc1034
defis:
  - affirmation: "Un changement DNS est toujours visible partout à l'instant même."
    reponse: faux
    explication: "Les caches gardent l'ancienne réponse le temps du TTL."
    phrase: "Attendre un effet immédiat d'un changement DNS : les caches gardent l'ancienne réponse."
  - affirmation: "Le DNS traduit un nom en adresse IP."
    reponse: vrai
    explication: "C'est l'annuaire d'Internet."
    phrase: "Le DNS traduit les noms en adresses."
---

## Définition

Le **DNS** est l'**annuaire** d'Internet : il traduit un **nom** (`exemple.fr`) en **adresse IP** que les machines savent joindre.

## Analogie

Le répertoire d'un téléphone : on tape un nom, il compose le numéro.

## En pratique

```bash
# affiche l'adresse liée au nom
dig +short exemple.fr
```

## Pièges courants

- Attendre un effet immédiat d'un changement DNS : les caches gardent l'ancienne réponse.
- Mettre un TTL très long juste avant une migration.

## À retenir

- Le DNS traduit les noms en adresses.
- Le TTL fixe la durée de cache.
