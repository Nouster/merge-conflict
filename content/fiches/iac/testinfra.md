---
mot: TESTINFRA
titre: Testinfra
niveau: 3
voir_aussi: [MOLECULE, VERIFIER, KITCHEN]
docs:
  - titre: Documentation de Testinfra
    url: https://testinfra.readthedocs.io/
defis:
  - affirmation: "Testinfra relit le code Ansible pour trouver les erreurs."
    reponse: faux
    explication: "Il inspecte un vrai serveur."
    phrase: "Tester ce que le module garantit déjà (« le paquet est installé ») au lieu du comportement (« la page répond »)."
  - affirmation: "Testinfra peut servir de vérificateur à Molecule."
    reponse: vrai
    explication: "Après la convergence."
    phrase: "Il regarde le résultat, pas le code."
---

## Définition

**Testinfra** est un greffon **pytest** qui vérifie l'**état réel** d'un serveur : un paquet est installé, un service tourne, un port écoute, un fichier a les bons droits. Il ne lit pas le code : il regarde le résultat.

## Analogie

Un inspecteur qui visite la maison terminée, au lieu de relire les plans.

## En pratique

```bash
cat > test_web.py <<'PY'
def test_nginx_tourne(host):
    assert host.service("nginx").is_running
    assert host.socket("tcp://0.0.0.0:80").is_listening
PY
pytest --hosts=ssh://web1 test_web.py
```

## Pièges courants

- Tester ce que le module garantit déjà (« le paquet est installé ») au lieu du comportement (« la page répond »).
- Lancer les tests sur la production plutôt que sur une machine jetable.

## À retenir

- Testinfra vérifie l'état réel d'un serveur avec pytest.
- Il regarde le résultat, pas le code.
