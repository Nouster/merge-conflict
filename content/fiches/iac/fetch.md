---
mot: FETCH
titre: "Module fetch"
niveau: 3
voir_aussi: [TEMPLATES, ANSIBLE]
docs:
  - titre: "Ansible – Module fetch"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/fetch_module.html
defis:
  - affirmation: "`fetch` envoie un fichier du poste vers la machine gérée."
    reponse: faux
    explication: "C'est l'inverse : `copy` envoie, `fetch` rapatrie."
    phrase: "Confondre `fetch` et `copy`."
  - affirmation: "`fetch` range par défaut les fichiers dans un dossier par hôte."
    reponse: vrai
    explication: "Cela évite qu'un hôte écrase le fichier d'un autre."
    phrase: "Un sous-dossier par machine."
---

## Définition

Le module **`fetch`** **rapatrie un fichier** d'une machine gérée vers ton poste. Pratique pour récupérer un journal ou une configuration.

## Analogie

Demander à chaque agence de t'envoyer son registre, rangé à son nom.

## En pratique

```yaml
- name: Récupérer le journal
  ansible.builtin.fetch:
    src: /var/log/app.log
    dest: recup/ # recup/<hôte>/var/log/app.log
```

## Pièges courants

- Confondre `fetch` et `copy`.
- Attendre le fichier directement dans `dest` : le nom de l'hôte s'intercale.

## À retenir

- Un sous-dossier par machine.
- `copy` descend, `fetch` remonte.
