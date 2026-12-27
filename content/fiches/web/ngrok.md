---
mot: NGROK
titre: "Tunnel vers localhost"
niveau: 3
voir_aussi: [TUNNEL]
docs:
  - titre: "Documentation ngrok"
    url: https://ngrok.com/docs
defis:
  - affirmation: "ngrok expose un port local via une URL publique, le temps de la session."
    reponse: vrai
    explication: "Le texte de la fiche le dit : ngrok expose un port local via une URL publique, le temps de la session."
    phrase: "ngrok expose un port local via une URL publique, le temps de la session."
  - affirmation: "ngrok déploie l'application en production, de façon permanente."
    reponse: faux
    explication: "Il ouvre seulement un tunnel vers ton poste, le temps de la session."
    phrase: "Laisser l'URL publique ouverte : n'importe qui peut atteindre ton appli tant que le tunnel tourne."
---

## Définition

**ngrok** est un service qui ouvre un tunnel depuis Internet vers ton localhost : une URL publique redirige vers un port de ta machine. Il sert à tester un webhook ou à montrer une appli en développement, sans la mettre en ligne.

## Analogie

Une boîte aux lettres temporaire qui renvoie le courrier vers ton bureau.

## En pratique

```bash
ngrok http 3000
# Forwarding  https://<sous-domaine>.ngrok-free.app -> http://localhost:3000
```

## Pièges courants

- Laisser l'URL publique ouverte : n'importe qui peut atteindre ton appli tant que le tunnel tourne.
- Croire que le tunnel sécurise l'appli : il expose le localhost tel quel, l'authentification reste à faire.

## À retenir

- ngrok expose un port local via une URL publique, le temps de la session.
- Une URL publique de tunnel disparaît quand le processus est arrêté.
