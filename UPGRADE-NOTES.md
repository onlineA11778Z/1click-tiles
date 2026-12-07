# 1Click Tiles — version 1.3

Replaces version 1.1 on the site. This release has **two parts**: the files in
this folder, and one paste into the Google Sheet's script.

> **If you have not yet put version 1.2 live, skip it.** The `Code.gs` in this
> folder contains everything 1.2's did and more, so a single paste covers both.
> That was tested both ways — from the script running on the Sheet today, and
> from 1.2's — and both land clean.

Nothing has to be done on any phone or tablet. The Apps Script address inside
`index.html` has not changed by a single character, and the script keeps the
same web app link, so **no link is pasted again, nobody is signed out, and no
app has to be deleted and installed again.** Staff keep their theme, display
size, favourites, pinned pages and anything waiting in the outbox.

---

## Part 1 — the site

Upload the contents of this folder to the `1click-tiles` repository, replacing
what is there, and let GitHub Pages publish.

Changed: `index.html`, `1ClickTiles-source.html`, `sw.js`, `Code.gs`,
`jk-jaquar.js`, `jk-kohler.js`, `README.md`. Everything else is byte-for-byte
what is on the site today.

The installed app fetches the new shell on the next open. One that has been
sitting in the background offers a **Reload** bar instead.

## Part 2 — the Sheet's script

Open the Google Sheet, then:

1. **Extensions → Apps Script**
2. Select everything in `Code.gs` and paste in the `Code.gs` from this folder,
   replacing it entirely. Save.
3. **Deploy → Manage deployments**
4. On the existing deployment, press the pencil, set **Version** to
   **New version**, and press **Deploy**.

Choose **New version of the existing deployment**, not *New deployment*. A new
version keeps the same `/exec` link, which is the whole point — the phones go
on talking to the address they already have. *New deployment* would mint a
second link and every device would have to be set up again.

The first time the app calls the updated script it adds columns to the end of
two tabs — `approval_pin` and `pin_at` on **DeleteRequests**, `jaquar_value`
and `kohler_value` on **Quotes**. Nothing else is touched: no tab is added,
renamed or removed, no existing column moves, and every row stays where it is.

**Between the two parts** the app notices the Sheet is behind and says so, on
Sync & data, to the admin only. Staff are not shown it. Until the script is
updated the newer things simply are not available, and anyone who reaches one
is told in plain words — nothing breaks and no raw error appears.

---

## What is different in 1.3

### Kohler is priced on CLP, HVR or MRP

The November 2026 list is in, in full, with all three rates on every item.

| Choice | What it is |
|---|---|
| **CLP** | the company list price |
| **HVR** | five points more off MRP than CLP — the "extra 5% on CLP" |
| **MRP** | the printed price |

**The extra 5% is now worked out for you.** HVR is CLP less five per cent of
MRP, so an item at 30% off on CLP is at 35% off on HVR. That rule was checked
against all **11,788** SKUs Kohler puts on the scheme and it holds exactly, to
the paisa — the app does not estimate it, it carries the published figure.

Each rate is shown with the discount it represents, so the picker reads:

```
CLP — ₹25,620 (40% off MRP)
HVR — ₹23,485 (45% off MRP)
MRP — ₹42,700
```

**Below HVR needs the admin.** Whichever of the three a line is priced on, the
floor is HVR, and the quotation cannot be saved under it without an admin or
co-admin approving it on the device. The salesperson is told the figure before
they type: *"You can go down to ₹23,485 (HVR, 45% off MRP) yourself; under that
an admin has to approve it."* That sentence now shows to **everyone on the
sales floor**, not only to accounts that may see cost — the rule is no use to
someone who cannot see where the line is.

**2,439 codes are not on the HVR scheme.** Those are not offered HVR at all,
and their floor is CLP. The app says so on the item rather than leaving it to
be guessed: *"It is not on the HVR scheme, so CLP is the floor."*

### Kohler is its own brand

- The quotation search now has five chips — **All brands · VARMORA · ICON ·
  Jaquar · Kohler** — in place of the single "Sanitary" one. Picking Kohler
  searches Kohler alone.
- Every quotation records its Kohler value and its Jaquar value separately.
- The dashboard's brand split and each salesperson's brand split are now
  four-way, and Staff analytics has a **Kohler** column.

Quotations written before this release have nothing in those two columns, which
reads as nought — they are not changed in any way.

### The catalogue

| | before | now |
|---|---|---|
| Kohler items | 14,231 | **14,336** |
| …on the HVR scheme | — | 11,897 |
| …not on it | — | 2,439 |

105 codes are new on the 2026 list. One has been repriced (EOLIA TOWEL SHELF,
MRP 9,500 → 10,090). **126 codes have come off the list** — they are kept, so a
piece still sitting in the showroom can be quoted, but they carry a
**"not on the 2026 list"** marker and the app warns that the figures are from
the previous list.

---

## What 1.2 brought, if you are coming straight from 1.1

### GST is chosen on the quotation, not per product

Above the totals there is a GST line: **0% · 12% · 18%**, and **Excluding GST /
Including GST**. A new quotation starts at **0%**, so by default nothing is
added. At 0% the tax rows disappear from the customer copy, company copy,
WhatsApp text and PDF. Older quotations are left exactly as they were.

### Jaquar is priced on SDP, NRP or MRP

SDP and the five steps above it (+2 / 5 / 6 / 7 / 10%), NRP and NRP − 5%, or
MRP as printed. Below the dealer price needs approval; on an NRP line the floor
is NRP − 5%.

Both brands open on **MRP**, which is what the app did before, so nothing about
existing pricing moves unless somebody deliberately changes the basis.

### A PIN releases a reception deletion

When the reception admin asks for a visit or attendance row to be deleted, her
screen says **"Ask the main admin for the approval PIN."** The admin gets
**Send the PIN** / **Delete it myself** / **Reject**. Six digits appear on the
admin's screen and on hers, she types them, confirms, and the record goes. The
PIN lasts thirty minutes, reaches only those two devices, and cannot be used by
anyone else even if they learn it.

### The admin can delete warehouse items

Admin only — not a co-admin, not the sales floor, not the desk. The dialog warns
when stock is still on hand and offers to remove the movement history with it.

---

## Checked before release

- Every page drawn for all five roles — admin, co-admin, staff, reception,
  reception admin — **74 pages, no errors** (`smoke`).
- **59 checks in a real browser**: the GST choice, both brands' rate bases, the
  HVR rule proved across the whole 14,336-item list, the floor and the approval
  guard, the SKUs with no HVR scheme, the brand chips, the Jaquar/Kohler split
  on the quotation, the PIN passing between three separate signed-in devices,
  and the warehouse deletion (`feat`).
- **46 checks running the real `Code.gs`** against an in-memory Sheet — both
  column migrations, the PIN flow with wrong, stolen and expired PINs, the
  warehouse deletion, a 0% quotation staying at 0%, and an older phone that
  sends no brand figures being saved as nought (`gas`).
- **31 checks on each upgrade path**: the script running on the Sheet today →
  1.3, and 1.2 → 1.3. In both, a Sheet is filled by the old script, the new one
  is loaded over that same Sheet, and the tokens, quotations, guests and stock
  are all still there and still working (`gasupgrade`).
- The upgrade done the way it really happens — a phone signed in on the build
  that is live today, the files swapped underneath it, reloaded: still signed
  in, same token, same activation key, same Apps Script URL, theme, display
  size, favourites and pinned pages all kept, and the offline copy is the new
  one (`upgrade`).
- Interface checks against the build that is live today: no new tap target too
  small and no new contrast failure (`polish`), no console error, nothing
  animating while the app sits idle and nothing overflowing a 360px phone at
  any display size (`audit`).

---

## A note on `1ClickTiles-source.html`

It is a second, complete copy of the app, kept as "the readable source",
regenerated from this build with the Apps Script address blanked. It contains
no key.

`index.html` is itself readable, unminified source, so this file duplicates it.
If you would rather the whole app were not published twice, delete
`1ClickTiles-source.html` from the repository; nothing refers to it.
