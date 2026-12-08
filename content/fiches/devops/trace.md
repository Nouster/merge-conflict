---
mot: TRACE
titre: Trace distribuée
niveau: 3
voir_aussi: [OBSERVABILITE, LOG, MONITORING]
docs:
  - titre: Documentation OpenTelemetry – Traces
    url: https://opentelemetry.io/docs/concepts/signals/traces/
defis:
  - affirmation: "Un service qui ne transmet pas l'en-tête coupe la trace en deux."
    reponse: vrai
    explication: "L'identifiant doit passer à chaque appel."
    phrase: "Un service qui ne transmet pas l'en-tête : la trace se coupe en deux."
  - affirmation: "Sur un gros trafic, on trace 100 % des requêtes."
    reponse: faux
    explication: "On échantillonne."
    phrase: "Tout tracer à 100 % sur un gros trafic : on échantillonne."
---

## Définition

Une **trace** suit **une requête de service en service** grâce à un identifiant transmis d'appel en appel. Elle montre où le temps passe : 20 ms dans l'API, 900 ms dans le service de paiement.

## Analogie

Le suivi d'un colis : chaque entrepôt scanne le même numéro, et l'on voit où il est resté bloqué trois jours.

## En pratique

```bash
# L'en-tête qui voyage d'un service à l'autre (W3C Trace Context)
curl -H "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01" \
     https://api.example/commandes
```

## Pièges courants

- Un service qui ne transmet pas l'en-tête : la trace se coupe en deux.
- Tout tracer à 100 % sur un gros trafic : on échantillonne.

## À retenir

- Le parcours d'une requête entre services.
- Un identifiant transmis à chaque appel.
- Trouver où le temps est perdu.
