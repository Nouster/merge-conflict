---
mot: LOGIN
titre: "terraform login"
niveau: 1
voir_aussi: [BACKEND]
docs:
  - titre: "Terraform – Commande login"
    url: https://developer.hashicorp.com/terraform/cli/commands/login
defis:
  - affirmation: "`terraform login` chiffre le jeton sur le disque."
    reponse: faux
    explication: "Par défaut, le jeton est enregistré en clair."
    phrase: "Croire le jeton chiffré : il est écrit en clair par défaut."
  - affirmation: "`terraform login` enregistre un jeton d'API."
    reponse: vrai
    explication: "Il sert ensuite aux commandes qui parlent à HCP Terraform."
    phrase: "La commande enregistre un jeton."
---

## Définition

**terraform login** obtient et **enregistre un jeton d'API** pour HCP Terraform. On ne le recopie plus à chaque commande.

## Analogie

Se faire remettre un badge à l'accueil, puis le garder dans sa poche.

## En pratique

```bash
terraform login # ouvre le navigateur pour créer le jeton
terraform logout # oublie le jeton
```

## Pièges courants

- Croire le jeton chiffré : il est écrit en clair par défaut.
- Lancer `login` dans un pipeline, où personne ne peut répondre.

## À retenir

- La commande enregistre un jeton.
- `logout` le retire.
