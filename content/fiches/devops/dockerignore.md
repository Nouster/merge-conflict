---
mot: DOCKERIGNORE
titre: .dockerignore
niveau: 2
voir_aussi: [COPY, DOCKERFILE, SECRET]
docs:
  - titre: "Docker Docs – Build context : .dockerignore"
    url: https://docs.docker.com/build/concepts/context/#dockerignore-files
defis:
  - affirmation: "`.dockerignore` n'accélère pas le build."
    reponse: faux
    explication: "Moins de fichiers envoyés, c'est plus rapide."
    phrase: "Moins de fichiers envoyés, c'est un build plus rapide."
  - affirmation: "Il évite d'embarquer `.git` ou un `.env` avec `COPY . .`."
    reponse: vrai
    explication: "Des secrets resteraient dans l'image."
    phrase: "Il évite d'embarquer `.git` ou un `.env` avec `COPY . .`."
---

## Définition

Le fichier **`.dockerignore`** liste ce qu'on **n'envoie pas** au build : `.git`, `node_modules`, `.env`… Il marche comme un `.gitignore`, pour le contexte de `docker build`.

## Analogie

Trier ses affaires avant un déménagement : on ne paie pas le transport de ce qu'on jette.

## En pratique

```bash
cat > .dockerignore <<'FIN'
.git
.env
node_modules
*.log
FIN
```

## Pièges courants

- L'oublier et embarquer un `.env` plein de secrets.
- Exclure un fichier dont le build a besoin.

## À retenir

- Il évite d'embarquer `.git` ou un `.env` avec `COPY . .`.
- Moins de fichiers envoyés, c'est un build plus rapide.
