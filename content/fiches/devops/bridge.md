---
mot: BRIDGE
titre: "Réseau bridge"
niveau: 2
voir_aussi: [VOLUME, MANIFEST, DOCKER]
docs:
  - titre: "Docker Docs – Réseau bridge"
    url: https://docs.docker.com/engine/network/drivers/bridge/
defis:
  - affirmation: "Sur un réseau créé à la main, les conteneurs se trouvent par leur nom."
    reponse: vrai
    explication: "Le réseau **bridge** relie les conteneurs d'un même hôte dans un réseau privé."
    phrase: "Réseau privé d'un hôte."
  - affirmation: "Le bridge par défaut résout les noms des conteneurs."
    reponse: faux
    explication: "Publier tous les ports annule l'isolation."
    phrase: "Sur le bridge par défaut, les conteneurs ne se trouvent pas par leur nom."
---

## Définition

Le réseau **bridge** relie les conteneurs d'un même hôte dans un réseau privé.

## Analogie

Le réseau interne d'un immeuble.

## En pratique

```bash
docker network create backend
docker run -d --network backend --name db postgres
```

## Pièges courants

- Sur le bridge par défaut, les conteneurs ne se trouvent pas par leur nom.
- Publier tous les ports annule l'isolation.

## À retenir

- Réseau privé d'un hôte.
- Créer le sien pour le DNS.
