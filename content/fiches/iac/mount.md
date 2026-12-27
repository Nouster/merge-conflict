---
mot: MOUNT
titre: Module mount
niveau: 2
voir_aussi: [MODULE, FICHIER, FACTS]
docs:
  - titre: Documentation d'Ansible – ansible.posix.mount
    url: https://docs.ansible.com/ansible/latest/collections/ansible/posix/mount_module.html
defis:
  - affirmation: "`state: present` monte immédiatement le disque."
    reponse: faux
    explication: "Il écrit seulement `fstab` ; `mounted` monte."
    phrase: "Utiliser `present` en attendant que le disque soit monté."
  - affirmation: "`state: mounted` monte et inscrit dans `fstab`."
    reponse: vrai
    explication: "Le montage survit au redémarrage."
    phrase: "`mounted` : maintenant et au démarrage."
---

## Définition

Le module **`mount`** **attache un système de fichiers à un dossier** et gère son entrée dans `/etc/fstab`.

## Analogie

Brancher un tiroir dans un meuble et noter sa place pour la prochaine fois.

## En pratique

```yaml
- ansible.posix.mount:
    path: /data
    src: /dev/xvdf
    fstype: ext4
    state: mounted # monte et écrit fstab
```

## Pièges courants

- Utiliser `present` en attendant que le disque soit monté.
- Confondre `unmounted` et `absent` : le second retire aussi la ligne de `fstab`.

## À retenir

- `mounted` : maintenant et au démarrage.
- Collection `ansible.posix`.
