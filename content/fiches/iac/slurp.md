---
mot: SLURP
titre: Module slurp
niveau: 2
voir_aussi: [LOOKUP, FETCH, MODULE]
docs:
  - titre: "Documentation d'Ansible – module slurp"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/slurp_module.html
defis:
  - affirmation: "`slurp` lit un fichier du poste de contrôle."
    reponse: faux
    explication: "Il lit sur la machine gérée ; `lookup('file', …)` lit en local."
    phrase: "Confondre avec `lookup('file')`, qui lit sur le poste de contrôle."
  - affirmation: "Le contenu renvoyé par `slurp` est encodé en base64."
    reponse: vrai
    explication: "Il faut le décoder avec `b64decode`."
    phrase: "`slurp` renvoie du base64 : on le décode avec `b64decode`."
---

## Définition

**`slurp`** **lit un fichier sur la machine gérée** et renvoie son contenu **encodé en base64**, ce qui permet de transporter aussi des fichiers binaires.

## Analogie

Recevoir un document par fax codé : il faut le déchiffrer avant de le lire.

## En pratique

```yaml
- ansible.builtin.slurp:
    src: /etc/hostname
  register: fichier

- ansible.builtin.debug:
    msg: "{{ fichier.content | b64decode }}"   # décodage
```

## Pièges courants

- Confondre avec `lookup('file')`, qui lit sur le poste de contrôle.
- S'en servir pour copier de gros fichiers : préférer `fetch`.

## À retenir

- `slurp` renvoie du base64 : on le décode avec `b64decode`.
- Le contenu est dans `content`.
