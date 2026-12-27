---
mot: AGENTPOOL
titre: "Agent pool"
niveau: 3
voir_aussi: [AGENT, CLOUD]
docs:
  - titre: "HCP Terraform – Groupes d'agents"
    url: https://developer.hashicorp.com/terraform/cloud-docs/agents/agent-pools
defis:
  - affirmation: "Il faut ouvrir un port entrant pour qu'un agent reçoive des tâches."
    reponse: faux
    explication: "L'agent initie lui-même la connexion sortante."
    phrase: "Ouvrir le pare-feu en entrée sans besoin."
  - affirmation: "Un agent pool permet à HCP Terraform d'atteindre un réseau privé."
    reponse: vrai
    explication: "Les agents s'exécutent à l'intérieur de ce réseau."
    phrase: "Les exécuteurs vivent chez toi."
---

## Définition

Un **agent pool** regroupe des **exécuteurs installés dans ton réseau**, que HCP Terraform utilise pour lancer les runs.

## Analogie

Une équipe sur place qui vient chercher ses ordres au siège.

## En pratique

```bash
# lancer un agent avec le jeton du groupe
export TFC_AGENT_TOKEN="$TOKEN"
./tfc-agent
```

## Pièges courants

- Ouvrir le pare-feu en entrée sans besoin.
- Oublier de passer le workspace en mode d'exécution « agent ».

## À retenir

- Les exécuteurs vivent chez toi.
- Connexion sortante uniquement.
