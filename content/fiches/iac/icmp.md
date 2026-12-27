---
mot: ICMP
titre: "ICMP"
niveau: 1
voir_aussi: [PING, SSH, AWS]
docs:
  - titre: Fournisseur AWS de Terraform – aws_network_acl_rule
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/network_acl_rule
defis:
  - affirmation: "Le module `ping` d'Ansible utilise ICMP."
    reponse: faux
    explication: "Il passe par SSH et exécute Python."
    phrase: "Le confondre avec le module `ping` d'Ansible, qui passe par SSH."
  - affirmation: "La commande `ping` envoie des messages ICMP."
    reponse: vrai
    explication: "Elle attend une réponse d'écho."
    phrase: "Le `ping` système parle ICMP."
---

## Définition

**ICMP** est le protocole des **messages de contrôle** du réseau : la commande `ping` l'utilise pour demander un écho.

## Analogie

Crier « ohé » et attendre l'écho, sans entamer de conversation.

## En pratique

```bash
ping -c 3 203.0.113.10   # trois demandes d'écho ICMP
```

## Pièges courants

- Le confondre avec le module `ping` d'Ansible, qui passe par SSH.
- Conclure qu'une machine silencieuse est éteinte.

## À retenir

- Pas de port, contrairement à TCP.
- Le `ping` système parle ICMP.
