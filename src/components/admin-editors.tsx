"use client";

import { Pencil, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import type { Product } from "@/lib/catalog";
import type { DemoInventory } from "@/lib/demo";
import type { Campaign } from "@/lib/campaigns";
import { collections } from "@/lib/collections";
import { useDemo } from "./demo-provider";

export function EditProduct({
  product,
  record,
}: {
  product: Product;
  record: DemoInventory;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { updateInventory } = useDemo();
  const [error, setError] = useState("");
  const preview = record.preview ?? product;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const price = Number(form.get("price"));
    const originalPrice = Number(form.get("originalPrice")) || undefined;
    const description = String(form.get("description")).trim();
    if (!name || !description || (originalPrice && originalPrice < price)) {
      setError(
        "Enter a name and description, and ensure the list price is at least the sale price.",
      );
      return;
    }
    updateInventory({
      productId: product.id,
      stock: Number(form.get("stock")),
      active: form.get("listing") === "active",
      preview: { name, price, originalPrice, description },
    });
    dialog.current?.close();
  }

  return (
    <>
      <button
        className="text-action"
        aria-label={`Edit ${product.name}`}
        onClick={() => {
          setError("");
          dialog.current?.querySelector("form")?.reset();
          dialog.current?.showModal();
        }}
      >
        <Pencil size={14} /> Edit
      </button>
      <dialog
        ref={dialog}
        className="admin-edit-dialog"
        aria-label={`Edit ${product.name}`}
      >
        <div className="panel-heading">
          <h2>Edit product</h2>
          <button
            className="icon-button"
            aria-label="Close editor"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <p className="muted">
          Update the sample catalog record in this browser.
        </p>
        <form
          key={JSON.stringify(record)}
          onSubmit={submit}
          className="demo-form-grid"
        >
          <label className="wide">
            Product name
            <input
              name="name"
              required
              maxLength={90}
              defaultValue={preview.name}
            />
          </label>
          <label>
            Sale price (₹)
            <input
              name="price"
              type="number"
              min={1}
              max={1000000}
              required
              defaultValue={preview.price}
            />
          </label>
          <label>
            List price (₹)
            <input
              name="originalPrice"
              type="number"
              min={1}
              max={1000000}
              defaultValue={preview.originalPrice}
            />
          </label>
          <label>
            Stock quantity
            <input
              name="stock"
              type="number"
              min={0}
              max={999}
              required
              defaultValue={record.stock}
            />
          </label>
          <label>
            Listing status
            <select
              name="listing"
              defaultValue={record.active ? "active" : "draft"}
            >
              <option value="active">Active</option>
              <option value="draft">Draft</option>
            </select>
          </label>
          <label className="wide">
            Description
            <textarea
              name="description"
              rows={4}
              required
              maxLength={600}
              defaultValue={preview.description}
            />
          </label>
          {error && (
            <p className="error wide" role="alert">
              {error}
            </p>
          )}
          <div className="wide inline-actions">
            <button className="button button-dark" type="submit">
              Save product
            </button>
            <button
              className="button button-outline"
              type="button"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

const destinations = [
  { label: "All clothing", href: "/shop" },
  { label: "New arrivals", href: "/shop?new=true" },
  { label: "Jeans", href: "/shop?category=Jeans" },
  { label: "Hoodies", href: "/shop?category=Hoodies" },
  ...collections.map((collection) => ({
    label: collection.title,
    href: `/collections/${collection.slug}`,
  })),
];

export function EditCampaign({ campaign }: { campaign: Campaign }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { updateCampaign } = useDemo();
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const startsOn = value("startsOn");
    const endsOn = value("endsOn");
    if (
      ["name", "kicker", "headline", "description", "label"].some(
        (field) => !value(field),
      )
    ) {
      setError("Please fill in the campaign text and button label.");
      return;
    }
    if (startsOn && endsOn && endsOn < startsOn) {
      setError("End date must be on or after the start date.");
      return;
    }
    updateCampaign({
      ...campaign,
      name: value("name"),
      kicker: value("kicker"),
      headline: value("headline"),
      description: value("description"),
      label: value("label"),
      href: value("href"),
      startsOn,
      endsOn,
      active: value("status") === "active",
    });
    dialog.current?.close();
  }

  return (
    <>
      <button
        className="text-action"
        aria-label={`Edit campaign ${campaign.name}`}
        onClick={() => {
          setError("");
          dialog.current?.querySelector("form")?.reset();
          dialog.current?.showModal();
        }}
      >
        <Pencil size={14} /> Edit campaign
      </button>
      <dialog
        ref={dialog}
        className="admin-edit-dialog"
        aria-label="Edit campaign"
      >
        <div className="panel-heading">
          <h2>Edit campaign</h2>
          <button
            className="icon-button"
            aria-label="Close editor"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <p className="muted">
          Changes appear in the homepage carousel in this browser.
        </p>
        <form
          key={JSON.stringify(campaign)}
          onSubmit={submit}
          className="demo-form-grid"
        >
          <label className="wide">
            Campaign name
            <input
              name="name"
              required
              maxLength={70}
              defaultValue={campaign.name}
            />
          </label>
          <label className="wide">
            Eyebrow
            <input
              name="kicker"
              required
              maxLength={45}
              defaultValue={campaign.kicker}
            />
          </label>
          <label className="wide">
            Headline
            <textarea
              name="headline"
              rows={2}
              required
              maxLength={45}
              defaultValue={campaign.headline}
            />
          </label>
          <label className="wide">
            Description
            <textarea
              name="description"
              rows={3}
              required
              maxLength={180}
              defaultValue={campaign.description}
            />
          </label>
          <label>
            Button label
            <input
              name="label"
              required
              maxLength={30}
              defaultValue={campaign.label}
            />
          </label>
          <label>
            Landing page
            <select name="href" defaultValue={campaign.href}>
              {destinations.map((destination) => (
                <option key={destination.href} value={destination.href}>
                  {destination.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Start date
            <input
              name="startsOn"
              type="date"
              defaultValue={campaign.startsOn}
            />
          </label>
          <label>
            End date
            <input name="endsOn" type="date" defaultValue={campaign.endsOn} />
          </label>
          <label>
            Campaign status
            <select
              name="status"
              defaultValue={campaign.active ? "active" : "paused"}
            >
              <option value="active">Active</option>
              <option value="paused">Paused</option>
            </select>
          </label>
          {error && (
            <p className="error wide" role="alert">
              {error}
            </p>
          )}
          <div className="wide inline-actions">
            <button className="button button-dark" type="submit">
              Save campaign
            </button>
            <button
              className="button button-outline"
              type="button"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
