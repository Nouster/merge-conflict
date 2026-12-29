---
mot: KNIFE
titre: knife (Chef)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation knife (Chef)
  url: https://docs.chef.io/workstation/knife/
defis:
- affirmation: knife envoie les cookbooks vers le serveur Chef.
  reponse: vrai
  explication: knife pilote le serveur Chef.
  phrase: knife pilote le serveur Chef
- affirmation: knife applique lui-même les recettes sur chaque nœud.
  reponse: faux
  explication: C'est chef-client, sur la machine, qui applique les recettes.
  phrase: 'Croire qu''il configure le nœud : c''est chef-client, sur la machine, qui applique les recettes.'
---

## Définition

knife est **l'outil en ligne de commande qui parle au serveur Chef**. On y gère les nœuds, les rôles et l'envoi des cookbooks depuis son poste.

## Analogie

La télécommande qui pilote les appareils depuis le canapé.

## En pratique

```bash
# lister les machines
knife node list
# envoyer un cookbook au serveur
knife cookbook upload nginx
knife node show web1
```

## Pièges courants

- Croire qu'il configure le nœud : c'est chef-client, sur la machine, qui applique les recettes.
- Modifier un cookbook sans l'envoyer : les nœuds gardent l'ancienne version.

## À retenir

- knife pilote le serveur Chef
- Envoyer le cookbook après modification
