---
mot: TERRATEST
titre: Terratest
niveau: 3
voir_aussi: [VERIFIER, KITCHEN, TESTINFRA]
docs:
  - titre: Documentation de Terratest
    url: https://terratest.gruntwork.io/docs/
defis:
  - affirmation: "Terratest simule le cloud sans rien créer."
    reponse: faux
    explication: "Il déploie pour de vrai."
    phrase: "Oublier `defer Destroy` : un test qui échoue laisse des ressources payantes."
  - affirmation: "Un test Terratest se termine en détruisant ce qu'il a créé."
    reponse: vrai
    explication: "Avec `defer terraform.Destroy`."
    phrase: "On le garde pour les tests essentiels."
---

## Définition

**Terratest** est une bibliothèque **Go** qui teste un module en le **déployant pour de vrai** : `InitAndApply`, puis des vérifications (une URL répond, un port est fermé), puis `Destroy`. C'est fiable mais **lent et payant** : on le réserve à l'essentiel.

## Analogie

Un vol d'essai : seul moyen d'être sûr, mais on ne le fait pas pour chaque vis.

## En pratique

```bash
cat > web_test.go <<'GO'
func TestWeb(t *testing.T) {
	opts := &terraform.Options{TerraformDir: "../modules/web"}
	defer terraform.Destroy(t, opts)
	terraform.InitAndApply(t, opts)
	url := terraform.Output(t, opts, "url")
	http_helper.HttpGetWithRetry(t, url, nil, 200, "ok", 10, 5*time.Second)
}
GO
go test -v -timeout 30m
```

## Pièges courants

- Oublier `defer Destroy` : un test qui échoue laisse des ressources payantes.
- Lancer tous les tests à chaque commit : la facture et l'attente explosent.

## À retenir

- Terratest déploie, vérifie puis détruit.
- On le garde pour les tests essentiels.
