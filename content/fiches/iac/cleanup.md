---
mot: CLEANUP
titre: Étape cleanup (Molecule)
niveau: 3
voir_aussi: [MOLECULE, IDEMPOTENCE, ROLE]
docs:
  - titre: Documentation de Molecule
    url: https://docs.ansible.com/projects/molecule/
defis:
  - affirmation: "Détruire l'instance de test efface aussi tout ce que le test a créé ailleurs."
    reponse: faux
    explication: "Les ressources externes, comme un DNS, restent."
    phrase: "Compter sur `destroy` pour les ressources externes : il faut les nettoyer à part."
  - affirmation: "`molecule cleanup` exécute un playbook de nettoyage."
    reponse: vrai
    explication: "Il sert à défaire les effets externes du test."
    phrase: "`cleanup` nettoie, `destroy` supprime l'instance."
---

## Définition

**`cleanup`** est une étape de **Molecule** qui défait ce qu'un test a modifié **hors de l'instance** : comptes, enregistrements, fichiers distants.

## Analogie

Après un pique-nique, on ramasse ses déchets même si l'on jette la nappe.

## En pratique

```yaml
# molecule/default/cleanup.yml
- hosts: localhost
  tasks:
    - name: Supprimer le fichier créé hors instance
      ansible.builtin.file:
        path: /tmp/essai.flag
        state: absent
```

## Pièges courants

- Compter sur `destroy` pour les ressources externes : il faut les nettoyer à part.
- Écrire un nettoyage qui échoue s'il n'y a rien à supprimer : il doit être rejouable.

## À retenir

- `cleanup` nettoie, `destroy` supprime l'instance.
- `destroy` s'occupe de l'instance.
