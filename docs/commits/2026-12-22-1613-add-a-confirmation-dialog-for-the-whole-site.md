# Créer une boîte de confirmation

> `bf2386c` · _Add a confirmation dialog for the whole site_
> mardi 22 décembre 2026, 16:13 · 9 fichiers, +449 −9 · sur `main`

## En bref

`window.confirm` affiche une boîte du navigateur et bloque la page. `useConfirm()` pose la question dans une boîte du site.

```ts
if (!(await confirm({ title, confirmLabel }))) return;
```

## Fichier par fichier

- `ConfirmContext.tsx` _(nouveau)_ : une seule boîte pour tout le site. Annuler ou Échap vaut « non ».
- `alert-dialog.tsx` _(nouveau)_ : son apparence.

---

[← précédent](2026-12-22-1514-confirm-the-batch-actions-of-the-mailbox.md) · [index](README.md) · [suivant →](2026-12-22-1615-confirm-the-mailbox-actions-in-the-site-dialog.md)
