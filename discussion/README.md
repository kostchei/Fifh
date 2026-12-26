# FiFh Discussion Board (Azure Static Web Apps)

A token-gated discussion board (blog + threaded comments + protected image uploads + revocable invite links) built for **Azure Static Web Apps** with Managed Azure Functions and Azure Storage.

## Features

- **True Token-Gated Access:** All posts, comments, and uploaded images are served through `/api/*` after checking `?token=...` (or the `X-Access-Token` header). Without a valid token, visitors only see the access prompt.
- **Individual Revocable Invite Links:** Generate a unique URL per friend or playtest group, optionally pre-fill their display name, restrict access to a specific thread, set an expiration, or revoke at any time.
- **Built-in Admin UI:** Open the site with your `ADMIN_TOKEN` URL to create/edit/delete threads, upload/paste images, moderate comments, and manage invite links.
- **Threaded Discussions & Images:** Supports nested replies, Markdown (including tables), file-picker image uploads, and direct clipboard image paste (up to 5 MB per image).
- **Seeded First Thread:** Automatically seeds your first discussion post (*Speed of Play*, *Tension at All Levels*, *Playability of All Character Types*) when the database is empty.

---

## Run Locally (No Azure Account Needed)

From `e:\FiFh\discussion`:

```powershell
npm start
```

Then open the printed Admin URL in your browser:

```text
http://127.0.0.1:4280/?token=dev-admin-token
```

Local data (posts, comments, invite tokens, and uploaded images) is stored in `discussion/.local-data/` (gitignored).

---

## Deploy to Azure Static Web Apps

### 1. Create an Azure Storage Account
1. In the [Azure Portal](https://portal.azure.com), create a **Storage account** (Standard, LRS — typically pennies per month).
2. Open **Security + networking → Access keys** and copy **Connection string** (`key1`).
3. Tables (`discussionposts`, `discussioncomments`, `discussiontokens`) and the private blob container (`discussion-images`) are created automatically on the first request.

### 2. Create an Azure Static Web App
1. In the Azure Portal, create a **Static Web App** (Free tier works).
2. Connect it to your GitHub repository and branch, then choose **Build Presets: Custom**:
   - **App location:** `discussion/app`
   - **Api location:** `discussion/api`
   - **Output location:** *(leave empty)*
3. Azure will automatically commit a GitHub Actions workflow to your repo and deploy both the static frontend and the Managed Functions API.

### 3. Configure Environment Variables in Azure SWA
In your Static Web App in the Azure Portal, go to **Settings → Environment variables** and add:

| Name | Value |
| --- | --- |
| `ADMIN_TOKEN` | A long random secret string (e.g., 32+ random characters) |
| `STORAGE_CONNECTION_STRING` | Your Azure Storage Account connection string from Step 1 |

Click **Apply**.

### 4. Open Your Admin URL & Share Invite Links
Visit:

```text
https://<your-app>.azurestaticapps.net/?token=<YOUR_ADMIN_TOKEN>
```

From there, click **Invite Links** in the top bar to generate and copy individual `?token=...` URLs for each person or playtest group.
