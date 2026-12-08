---
mot: TRAVERSAL
titre: Path traversal
niveau: 2
voir_aussi: [ALLOWLIST, IDOR, SSRF]
docs:
  - titre: OWASP – Path Traversal
    url: https://owasp.org/www-community/attacks/Path_Traversal
defis:
  - affirmation: "Supprimer les « ../ » une seule fois suffit à bloquer le path traversal."
    reponse: faux
    explication: "`....//` redevient `../` après suppression : il faut résoudre le chemin et vérifier le dossier."
    phrase: "Supprimer les `../` une seule fois : `....//` redevient `../` après le nettoyage."
  - affirmation: "Le plus sûr est de ne jamais construire un chemin de fichier avec le nom fourni par l'utilisateur."
    reponse: vrai
    explication: "On utilise un identifiant connu du serveur."
    phrase: "Ne jamais construire un chemin avec le nom fourni par l'utilisateur."
---

## Définition

Le **path traversal** (traversée de répertoires) utilise des `../` dans un nom de fichier pour **sortir du dossier autorisé** et lire, voire écrire, n'importe quel fichier du serveur : configuration, clés, mots de passe.

## Analogie

Dans un hôtel, demander la chambre « 12/../../bureau-du-directeur » et que l'ascenseur obéisse.

## En pratique

```javascript
import { resolve, sep } from "node:path";
const dossier = resolve("documents");
function cheminSur(nom) {
  const chemin = resolve(dossier, nom); // résout les ../
  if (!chemin.startsWith(dossier + sep)) throw new Error("accès refusé");
  return chemin;
}
cheminSur("../../etc/passwd"); // accès refusé
```

## Pièges courants

- Supprimer les `../` une seule fois : `....//` redevient `../` après le nettoyage.
- Faire confiance à l'extension : `../../config.json%00.pdf` peut passer certains contrôles.

## À retenir

- Des `../` pour sortir du dossier.
- Ne jamais construire un chemin avec le nom fourni par l'utilisateur.
- Sinon, résoudre le chemin et vérifier qu'il reste dans le dossier.
