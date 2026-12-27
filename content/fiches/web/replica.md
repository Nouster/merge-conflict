---
mot: REPLICA
titre: "Réplique de lecture"
niveau: 3
voir_aussi: [SHARD, THROUGHPUT]
docs:
  - titre: "MDN – Glossaire : Database"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Database
defis:
  - affirmation: "Une réplique accepte les écritures comme le principal."
    reponse: faux
    explication: "Elle est en lecture seule ; les écritures passent par le principal."
    phrase: "Écrire sur une réplique : elle est en lecture seule et refuse la requête."
  - affirmation: "Lire une réplique juste après une écriture peut renvoyer l'ancienne valeur."
    reponse: vrai
    explication: "C'est le retard de réplication qui crée cet écart passager."
    phrase: "Lire une réplique juste après une écriture peut renvoyer l'ancienne valeur : c'est le retard de réplication."
---

## Définition

Une **réplique** est une copie d'une base, mise à jour depuis le serveur principal, qui sert surtout à absorber les lectures. Les écritures restent sur le principal, puis se propagent aux répliques avec un petit retard.

## Analogie

Un double du registre : on consulte la copie pour ne pas déranger l'original, mais elle a toujours un peu de retard.

## En pratique

```bash
# Lecture envoyée à la réplique, écriture au principal
psql -h replica.db.example -c "SELECT count(*) FROM orders;"
psql -h primary.db.example -c "INSERT INTO orders DEFAULT VALUES;"
```

## Pièges courants

- Lire une réplique juste après une écriture peut renvoyer l'ancienne valeur : c'est le retard de réplication.
- Écrire sur une réplique : elle est en lecture seule et refuse la requête.

## À retenir

- Une réplique sert surtout à lire, les écritures vont au principal.
- Le retard de réplication peut afficher une donnée périmée.
