---
mot: URI
titre: Module uri
niveau: 2
voir_aussi: [CURL, MODULE]
docs:
  - titre: Documentation d'Ansible – Module uri
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/uri_module.html
defis:
  - affirmation: "Le module `uri` accepte n'importe quel code HTTP par défaut."
    reponse: faux
    explication: "Il attend 200."
    phrase: "Lancer `curl` avec `shell` alors que `uri` gère le code de retour."
  - affirmation: "Le module `uri` peut vérifier qu'un site répond."
    reponse: vrai
    explication: "Avec `url` et `status_code`."
    phrase: "`uri` parle HTTP."
---

## Définition

**`uri`** est le module Ansible qui **appelle un service web en HTTP** et vérifie la réponse. Il sert à tester une application après son déploiement.

## Analogie

Passer un coup de fil pour vérifier que la boutique répond.

## En pratique

```yaml
- name: Vérifier que le site répond
  ansible.builtin.uri:
    url: http://localhost/ping
    status_code: 200   # code attendu
```

## Pièges courants

- Lancer `curl` avec `shell` alors que `uri` gère le code de retour.
- Croire que tout code est accepté : par défaut seul 200 passe.

## À retenir

- `uri` parle HTTP.
- `status_code` fixe le code attendu.
